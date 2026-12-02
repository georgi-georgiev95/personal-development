export type AtLeastOne<T> = {
  [K in keyof T]-?: Required<Pick<T, K>> & Partial<Omit<T, K>>
}[keyof T]

export const applyUpdate = <T extends object>(
  item: T,
  update: AtLeastOne<T>
): T => ({ ...item, ...update })
