import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DatabaseSync } from 'node:sqlite'
import worker, {
  createTokenVerifier,
  callModel,
  JWKS_URL,
  MODEL,
  QUOTA_SCHEMA,
  reserveUsage,
} from './index.mjs'

const pair = await crypto.subtle.generateKey(
  {
    name: 'RSASSA-PKCS1-v1_5',
    modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]),
    hash: 'SHA-256',
  },
  true,
  ['sign', 'verify']
)
const jwk = {
  ...(await crypto.subtle.exportKey('jwk', pair.publicKey)),
  kid: 'fixture',
}
const now = Math.floor(Date.now() / 1000)
const claims = {
  aud: 'demo-pd-28',
  iss: 'https://securetoken.google.com/demo-pd-28',
  sub: 'owner',
  iat: now - 10,
  auth_time: now - 10,
  exp: now + 3600,
}
const encode = (value) =>
  Buffer.from(JSON.stringify(value)).toString('base64url')
async function sign(overrides = {}, header = { alg: 'RS256', kid: 'fixture' }) {
  const content = `${encode(header)}.${encode({ ...claims, ...overrides })}`
  return `${content}.${Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, new TextEncoder().encode(content))).toString('base64url')}`
}
const keyResponse = () =>
  Response.json(
    { keys: [jwk] },
    { headers: { 'cache-control': 'max-age=3600' } }
  )
function quota() {
  const database = new DatabaseSync(':memory:')
  database.exec(QUOTA_SCHEMA)
  return {
    database,
    prepare: (sql) => ({
      bind: (...args) => ({
        first: async () => database.prepare(sql).get(...args) ?? null,
      }),
    }),
  }
}
test('RS256 verification rejects forged, expired, wrong-project and invalid-claim tokens; keys are cached', async () => {
  let calls = 0
  const verify = createTokenVerifier(async (url) => {
    assert.equal(url, JWKS_URL)
    calls++
    return keyResponse()
  })
  const valid = await sign()
  assert.equal(await verify(valid, 'demo-pd-28'), 'owner')
  assert.equal(await verify(valid, 'demo-pd-28'), 'owner')
  assert.equal(calls, 1)
  for (const token of [
    undefined,
    'garbage',
    valid.replace(valid.split('.')[1], encode({ ...claims, sub: 'victim' })),
    await sign({ exp: now - 1 }),
    await sign({ aud: 'other-project' }),
    await sign({ iss: 'https://evil.test' }),
    await sign({ iat: now + 3600 }),
    await sign({ auth_time: now + 3600 }),
    await sign({ sub: '' }),
    await sign({}, { alg: 'none', kid: 'fixture' }),
    await sign({}, { alg: 'RS256', kid: 'unknown' }),
  ]) {
    await assert.rejects(verify(token, 'demo-pd-28'), {
      code: 'unauthenticated',
    })
  }
})

test('atomic SQL enforces five per UID, 15 globally and UTC reset even with concurrent callers', async () => {
  const store = quota()
  try {
    const reserve = (uid, day = '2026-10-09') =>
      reserveUsage(store, uid, new Date(day))
    assert.equal(
      (
        await Promise.all(Array.from({ length: 20 }, () => reserve('owner')))
      ).filter(Boolean).length,
      5
    )
    for (let user = 0; user < 2; user++) {
      assert.equal(
        (
          await Promise.all(
            Array.from({ length: 6 }, () => reserve(`user-${user}`))
          )
        ).filter(Boolean).length,
        5
      )
    }
    assert.equal(await reserve('new-user'), false)
    assert.ok(await reserve('owner', '2026-10-10'))
    assert.equal(
      store.database
        .prepare('SELECT count FROM usage WHERE uid = ?')
        .get('owner').count,
      1
    )
  } finally {
    store.database.close()
  }
})

const request = { messages: [{ role: 'user', content: 'Test request' }] }
const env = { FREE_PLAN_CONFIRMED: 'true', GROQ_API_KEY: 'fixture-only' }

test('Groq calls use the configured model and bounded output', async () => {
  const result = await callModel(request, env, async (url, options) => {
    assert.equal(url, 'https://api.groq.com/openai/v1/chat/completions')
    assert.deepEqual(JSON.parse(options.body), {
      ...request,
      model: MODEL,
      max_tokens: 400,
    })
    return Response.json({
      choices: [{ message: { content: '{"result":true}' } }],
    })
  })
  assert.deepEqual(result, { result: true })
})

test('provider timeout becomes a controlled deadline error', async () => {
  await assert.rejects(
    callModel(request, env, async () => {
      const error = new Error('provider timeout')
      error.name = 'TimeoutError'
      throw error
    }),
    { code: 'deadline-exceeded' }
  )
})

test('disabled configuration and oversized requests fail before calling Groq', async () => {
  const fetcher = () => assert.fail('Unexpected provider call')
  await assert.rejects(callModel(request, {}, fetcher), { code: 'unavailable' })
  await assert.rejects(
    callModel(
      {
        messages: [{ role: 'user', content: '界'.repeat(6000) }],
      },
      env,
      fetcher
    ),
    { code: 'invalid-argument' }
  )
})

test('the retired endpoint cannot use Groq or reserve quota', async () => {
  const response = await worker.fetch(
    new Request('https://worker.test/plan', {
      method: 'POST',
    })
  )
  assert.equal(response.status, 404)
})
