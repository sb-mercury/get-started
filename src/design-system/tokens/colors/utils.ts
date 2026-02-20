import type {TDSAuraColorName} from './aura'
import type {TDSSemanticColorName} from './semantic'

export type TDSAuraOrSemanticColorName = TDSAuraColorName | TDSSemanticColorName

export const colorNameToVar = (name: TDSAuraOrSemanticColorName): string => {
  return `var(--ds-${name})`
}
