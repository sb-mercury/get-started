/**
 * Utility — Map helpers
 * Ported from mercury-web/src/utils/Map/index.ts
 *
 * Immutable Map utilities. Subset of the full mercury-web
 * module — only the functions used by migrated DS components.
 */

/** Get an Array of [key, value] pairs from a Map. */
export const entries = <K, V>(m: Map<K, V>): Array<[K, V]> => {
  return Array.from(m.entries())
}

/** Get an Array of the values of a Map. */
export const values = <V>(m: Map<unknown, V>): Array<V> => Array.from(m.values())

/** Get an Array of the keys of a Map. */
export const keys = <K>(m: Map<K, unknown>): Array<K> => Array.from(m.keys())

/**
 * Create a Map from a Record.
 *
 * NB: numeric keys become strings (like Object.keys).
 */
export function fromRecord<K extends string, V>(obj: Record<K, V>): Map<K, V> {
  const m = new Map<K, V>()
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      m.set(key, obj[key])
    }
  }
  return m
}

/**
 * Map over entries, producing an array.
 * Callback receives (value, key, index).
 */
export const mapEntries = <To, K, V>(
  func: (value: V, key: K, index: number) => To,
  m: Map<K, V>,
): Array<To> => {
  return entries(m).map(([k, v], i) => func(v, k, i))
}

/**
 * Create a Map from an array, keyed by the given function.
 * Last duplicate key wins.
 */
export const fromArray = <K, V>(keyFunc: (value: V) => K, array: V[]): Map<K, V> =>
  new Map(array.map(v => [keyFunc(v), v]))

/** Return a new Map whose values are transformed by `func`. */
export const map = <NewV, K, V>(
  func: (value: V, key: K, index: number) => NewV,
  m: Map<K, V>,
): Map<K, NewV> => {
  const out = new Map<K, NewV>()
  let i = 0
  m.forEach((value, key) => {
    out.set(key, func(value, key, i++))
  })
  return out
}

/** Filter a Map, keeping entries where predicate returns true. */
export function filter<K, V>(
  predicate: (value: V, key: K) => boolean,
  m: Map<K, V>,
): Map<K, V> {
  const out = new Map<K, V>()
  m.forEach((value, key) => {
    if (predicate(value, key)) {
      out.set(key, value)
    }
  })
  return out
}

/** Is the Map empty? */
export const empty = (m: Map<unknown, unknown>) => m.size === 0

/** Does the Map have any members? */
export const nonempty = (m: Map<unknown, unknown>) => !empty(m)
