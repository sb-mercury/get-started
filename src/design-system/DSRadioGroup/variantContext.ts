import {createContext, useContext} from 'react'

export type TDSRadioButtonVariant = 'default' | 'block'

export const DSRadioButtonVariantContext =
  createContext<TDSRadioButtonVariant>('default')

export function useDSRadioButtonVariantContext() {
  return useContext(DSRadioButtonVariantContext)
}
