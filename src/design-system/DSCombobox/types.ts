import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import type React from 'react'

interface IIconDecoration {
  decorationType: 'icon'
  icon: IconDefinition
  className?: string
}

interface IImageDecoration {
  decorationType: 'image'
  src: string
  alt?: string
  className?: string
}

export type TDecorationTypes = IIconDecoration | IImageDecoration | undefined

export type IDSComboboxSubLabel =
  | string
  | React.ReactNode
  | {content: string | React.ReactNode; placement: 'bottom' | 'right'}

export interface IDSComboboxOption<V> {
  label: string
  labelOnceSelected?: string
  subLabel?: IDSComboboxSubLabel
  badge?: string
  decoration?: TDecorationTypes
  value: V
  optionDisabled?: boolean
  createsNewOption?: boolean
  onSelected?: () => void
  additionalMatches?: string[]
  creates?: boolean
  __sectionName?: string
}

export interface IDSComboboxGroupedOptions<V> {
  sectionName: string
  options: IDSComboboxOption<V>[]
}

export interface IDSComboboxUngroupedOptions<V> {
  sectionName: undefined
  options: IDSComboboxOption<V>[]
}

export type TDSComboboxSubsection<V> =
  | IDSComboboxGroupedOptions<V>
  | IDSComboboxUngroupedOptions<V>

export type IDSComboboxOptionProp<V> =
  | IDSComboboxOption<V>[]
  | TDSComboboxSubsection<V>[]

export type TDSComboboxSingleSelectVariant = {
  type: 'single-select'
}

export type TDSComboboxMultiSelectVariant = {
  type: 'multi-select'
  selectedValuesStyle: 'tags' | 'default'
}

export type TDSComboboxVariant =
  | TDSComboboxSingleSelectVariant
  | TDSComboboxMultiSelectVariant
