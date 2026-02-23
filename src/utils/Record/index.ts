/**
 * Utility — Record helpers
 * Ported from mercury-web/src/utils/Record.ts
 *
 * Type-safe wrappers around Object methods that preserve key types.
 */

import * as M from '@/utils/Map'

/** Type-safe Object.keys — returns `K[]` instead of `string[]`. */
export const recordKeys = <K extends string>(obj: Record<K, unknown>): K[] =>
  M.keys(M.fromRecord(obj))
