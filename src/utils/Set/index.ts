/**
 * Utility — Set helpers
 * Ported from mercury-web/src/utils/Set/index.ts
 *
 * Immutable Set utilities. Subset of the full mercury-web
 * module — only the functions used by migrated DS components.
 */

export type SetCreationParameter<K> = NonNullable<K | K[] | Set<K>>

/**
 * Get a Set from a single item, an array, or an existing Set.
 * Always returns a new Set instance.
 */
export const create = <K>(items: SetCreationParameter<K>): Set<K> => {
  if (items instanceof Set) {
    return new Set(items)
  }
  return new Set(Array.isArray(items) ? items : [items])
}

/** Get an Array of the values of a Set. */
export const values = <V>(s: Set<V>): Array<V> => Array.from(s.values())

/** Filter a Set, keeping values where predicate returns true. */
export function filter<V>(predicate: (value: V) => boolean, s: Set<V>): Set<V> {
  const out = new Set<V>()
  s.forEach(value => {
    if (predicate(value)) {
      out.add(value)
    }
  })
  return out
}

/** Is the Set empty? */
export const empty = (s: Set<unknown>) => s.size === 0

/** Does the Set have any members? */
export const nonempty = (s: Set<unknown>) => !empty(s)

/**
 * Type-safe `has()` that narrows the value type.
 */
export const has = <T>(val: unknown, s: Set<T>): val is T => {
  return (s as Set<unknown>).has(val)
}

/** Returns the intersection between two sets. */
export const intersection = <V>(s1: Set<V>, s2: Set<V>): Set<V> => {
  const out = new Set<V>()
  s1.forEach(v => {
    if (s2.has(v)) {
      out.add(v)
    }
  })
  return out
}

/** Combine all given Set entries into one Set. */
export const union = <T>(...sets: Set<T>[]): Set<T> => {
  const out = new Set<T>()
  for (const s of sets) {
    s.forEach(v => out.add(v))
  }
  return out
}

/** (A - B), preserving the order of A. */
export const difference = <T>(a: Set<T>, b: Set<unknown>): Set<T> =>
  filter(elem => !b.has(elem), a)
