import type {TCreateNewTagOption} from './types'

export const isCreateNewTagOption = (v: unknown): v is TCreateNewTagOption =>
  typeof v === 'object' && v !== null && 'type' in v && v.type === 'create'

/** Case-insensitive substring check */
export const caseInsensitiveIncludes = (haystack: string, needle: string): boolean =>
  haystack.toLowerCase().includes(needle.toLowerCase())

/** Check if a string array contains a value case-insensitively */
export const arrayIncludesCaseInsensitive = (
  arr: string[],
  value: string,
): boolean => arr.some(item => item.toLowerCase() === value.toLowerCase())

/** Strip diacritics from a string (e.g. "café" → "cafe") */
export const removeDiacritics = (str: string): string =>
  str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

/** Check if a string is non-empty after trimming */
export const isPresent = (value: string | null | undefined): value is string =>
  value !== null && value !== undefined && value.trim().length > 0
