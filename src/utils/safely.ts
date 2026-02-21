/**
 * Utility — safely / safelyOr
 * Ported from mercury-web/src/utils/safely.ts
 *
 * Null-safe function application helpers.
 */

/** Calls `then` if `maybe` is not null/undefined, else returns undefined. */
export function safely<T, U>(
  maybe: T | undefined | null,
  then: (t: T & {}) => U,
): U | undefined {
  if (maybe != null) {
    return then(maybe)
  }
  return undefined
}

/** Calls `then` if `maybe` is not null/undefined, else returns `orElse`. */
export function safelyOr<T, U>(
  maybe: T | undefined | null,
  then: (t: T & {}) => U,
  orElse: U,
): U {
  if (maybe != null) {
    return then(maybe)
  }
  return orElse
}
