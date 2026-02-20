const baseSpacingTokens = {
  'space-25': '4px',
  'space-50': '8px',
  'space-75': '12px',
  'space-100': '16px',
  'space-125': '20px',
  'space-150': '24px',
  'space-200': '32px',
  'space-250': '40px',
  'space-300': '48px',
  'space-350': '56px',
  'space-400': '64px',
  'space-450': '72px',
  'space-500': '80px',
  'space-600': '96px',
  'space-700': '112px',
  'space-800': '128px',
} as const

export type TBaseSpacingTokenName = keyof typeof baseSpacingTokens

const semanticSpacingTokens = {
  'input-horizontal-padding': baseSpacingTokens['space-75'],
  'input-vertical-padding': baseSpacingTokens['space-50'],
  'listbox-horizontal-padding': baseSpacingTokens['space-25'],
  'listbox-vertical-padding': baseSpacingTokens['space-25'],
  'option-horizontal-padding': baseSpacingTokens['space-50'],
  'option-vertical-padding': baseSpacingTokens['space-25'],
} as const

export type TSemanticSpacingTokenName = keyof typeof semanticSpacingTokens

const spacingTokens = {
  ...semanticSpacingTokens,
  ...baseSpacingTokens,
}

export default spacingTokens
