export class WorkerError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'WorkerError'
    this.code = code
  }
}

export const MODEL = 'qwen/qwen3.8-27b'
export const JWKS_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'
export const DAILY_LIMIT = 100
export const QUOTA_SCHEMA = `CREATE TABLE IF NOT EXISTS planner_usage (
  day TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  token_hashes TEXT NOT NULL
);`
export const RESERVE_SQL = `INSERT INTO planner_usage(day, count, token_hashes)
  SELECT ?1, 1, ?2 WHERE NOT EXISTS (
    SELECT 1 FROM planner_usage
    WHERE day = date(?1, '-1 day') AND instr(token_hashes, ?2) > 0
  )
  ON CONFLICT(day) DO UPDATE SET
    count = count + 1,
    token_hashes = token_hashes || substr(?2, 2)
  WHERE count < ${DAILY_LIMIT} AND instr(token_hashes, ?2) = 0
  RETURNING count`

const encoder = new TextEncoder()
const rejectToken = () => {
  throw new WorkerError(
    'unauthenticated',
    'A valid Firebase ID token is required.'
  )
}
const decodeBase64 = (text) =>
  Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), (c) =>
    c.charCodeAt(0)
  )

export function createTokenVerifier(fetcher = fetch) {
  let cached
  let expires = 0
  return async (token, projectId, now = Date.now()) => {
    let parts, header, claims
    try {
      if (typeof token !== 'string' || token.length > 8_192) rejectToken()
      parts = token.split('.')
      if (parts.length !== 3) rejectToken()
      header = JSON.parse(new TextDecoder().decode(decodeBase64(parts[0])))
      claims = JSON.parse(new TextDecoder().decode(decodeBase64(parts[1])))
      if (
        header?.alg !== 'RS256' ||
        typeof header.kid !== 'string' ||
        claims?.aud !== projectId ||
        claims.iss !== `https://securetoken.google.com/${projectId}` ||
        typeof claims.sub !== 'string' ||
        !claims.sub ||
        claims.sub.length > 128 ||
        !Number.isInteger(claims.exp) ||
        claims.exp <= now / 1000 ||
        !Number.isInteger(claims.iat) ||
        claims.iat > now / 1000 ||
        !Number.isInteger(claims.auth_time) ||
        claims.auth_time > now / 1000
      )
        rejectToken()
    } catch {
      rejectToken()
    }
    if (!cached || expires <= now) {
      const response = await fetcher(JWKS_URL, {
        signal: AbortSignal.timeout(5_000),
      })
      if (!response.ok)
        throw new WorkerError(
          'unavailable',
          'Identity verification unavailable.'
        )
      cached = (await response.json()).keys
      const maxAge = Number(
        response.headers.get('cache-control')?.match(/max-age=(\d+)/)?.[1] ?? 0
      )
      expires = now + Math.min(maxAge, 3_600) * 1000
    }
    const jwk = cached?.find(
      (key) => key.kid === header.kid && key.kty === 'RSA'
    )
    if (!jwk) rejectToken()
    try {
      const key = await crypto.subtle.importKey(
        'jwk',
        jwk,
        { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
        false,
        ['verify']
      )
      if (
        !(await crypto.subtle.verify(
          'RSASSA-PKCS1-v1_5',
          key,
          decodeBase64(parts[2]),
          encoder.encode(`${parts[0]}.${parts[1]}`)
        ))
      )
        rejectToken()
    } catch {
      rejectToken()
    }
    return claims.sub
  }
}

export async function callModel(request, env, fetcher = fetch) {
  if (env.FREE_PLAN_CONFIRMED !== 'true' || !env.GROQ_API_KEY)
    throw new WorkerError('unavailable', 'Groq configuration incomplete.')
  const body = JSON.stringify({ ...request, model: MODEL, max_tokens: 400 })
  if (encoder.encode(body).length > 16_000)
    throw new WorkerError(
      'invalid-argument',
      'Model request exceeds the byte limit.'
    )
  let response
  try {
    response = await fetcher(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body,
        signal: AbortSignal.timeout(20_000),
      }
    )
  } catch (error) {
    if (error?.name === 'TimeoutError')
      throw new WorkerError('deadline-exceeded', 'Model deadline exceeded.')
    throw new WorkerError('unavailable', 'Model inference unavailable.')
  }
  if (!response.ok)
    throw new WorkerError('unavailable', 'Model inference unavailable.')
  const payload = await response.json().catch(() => null)
  const content = payload?.choices?.[0]?.message?.content
  if (payload?.choices?.[0]?.message?.refusal)
    throw new WorkerError(
      'failed-precondition',
      'The model refused the request.'
    )
  if (typeof content !== 'string')
    throw new WorkerError(
      'unavailable',
      'The model returned an invalid response.'
    )
  try {
    return JSON.parse(content)
  } catch {
    throw new WorkerError('unavailable', 'The model returned invalid JSON.')
  }
}

export async function verifyChallenge(
  request,
  env,
  expectedAction,
  fetcher = fetch
) {
  if (
    !env.TURNSTILE_SECRET_KEY ||
    !env.TURNSTILE_HOSTNAME ||
    !env.PLAN_RATE_LIMIT
  )
    throw new WorkerError('unavailable', 'Turnstile configuration incomplete.')
  const ip = request.headers.get('cf-connecting-ip')
  if (!ip || !(await env.PLAN_RATE_LIMIT.limit({ key: ip })).success)
    throw new WorkerError('rate-limited', 'Too many requests.')
  const token = request.headers.get('x-turnstile-token')
  if (!token || token.length > 2_048)
    throw new WorkerError('challenge-required', 'Complete the verification.')

  const response = await fetcher(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
        remoteip: ip,
      }),
      signal: AbortSignal.timeout(5_000),
    }
  )
  if (!response.ok)
    throw new WorkerError('unavailable', 'Verification is unavailable.')
  const result = await response.json()
  if (
    result.success !== true ||
    result.hostname !== env.TURNSTILE_HOSTNAME ||
    result.action !== expectedAction
  )
    throw new WorkerError('challenge-required', 'Complete the verification.')

  const hash = await crypto.subtle.digest('SHA-256', encoder.encode(token))
  return (
    ':' +
    Array.from(new Uint8Array(hash), (byte) =>
      byte.toString(16).padStart(2, '0')
    ).join('') +
    ':'
  )
}

export async function reserveUsage(quota, challengeHash, now = new Date()) {
  const day = now.toISOString().slice(0, 10)
  const result = await quota
    .prepare(RESERVE_SQL)
    .bind(day, challengeHash)
    .first()
  if (result) return true
  const usage = await quota
    .prepare('SELECT count FROM planner_usage WHERE day = ?')
    .bind(day)
    .first()
  if (usage?.count >= DAILY_LIMIT) return false
  throw new WorkerError(
    'challenge-required',
    'Complete the verification again.'
  )
}

export default {
  fetch() {
    return new Response('Not found.', { status: 404 })
  },
}
