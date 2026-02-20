import type {
  LightThemeBackgroundColorName,
  LightThemeBorderColorName,
  LightThemeColorName,
  LightThemeDataVisColorName,
  LightThemeIconColorName,
  LightThemeTextColorName,
} from './lightTheme'

export type TDSSemanticColorName = LightThemeColorName
export type TDSSemanticTheme = Record<TDSSemanticColorName, string>

export type TDSTextColorName = LightThemeTextColorName
export type TDSBackgroundColorName = LightThemeBackgroundColorName
export type TDSIconColorName = LightThemeIconColorName
export type TDSBorderColorName = LightThemeBorderColorName
export type TDSDataVisualizationColorName = LightThemeDataVisColorName
