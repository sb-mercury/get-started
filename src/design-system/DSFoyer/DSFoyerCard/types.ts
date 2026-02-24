/**
 * Design System -- DSFoyerCard Types
 * Migrated from mercury-web/src/design-system/DSFoyer/DSFoyerCard/types.ts
 */
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import type React from 'react'

export type TDSFoyerCardTopToastMessage =
  | {
      kind: 'textWithIcon'
      content: React.ReactNode
      icon?: IconDefinition
    }
  | {kind: 'custom'; content: React.ReactNode}
  | {kind: 'displayedOnMobile'; content: React.ReactNode}

export interface IFoyerCardProps {
  classNames?: {
    /**
     * CSS class to apply to the wrapper `div` element,
     * which also wraps topToastMessage and rightPane (if present)
     */
    wrapper?: string

    /**
     * CSS class to apply to the contents of the main card,
     * i.e. excluding the topToastMessage and rightPane.
     */
    onlyCardWrapper?: string

    /**
     * CSS class to apply to the `div` that wraps the
     * `heading` and `subheading`.
     */
    headers?: string

    /**
     * CSS class to apply to the `div` that wraps `rightPane`.
     */
    rightPane?: string
  }

  /**
   * Sets the content of the main heading element.
   * You can pass a ReactNode or string to this prop.
   * When a string is passed the default DSText styling of
   * `size: title-secondary` and `color: text-title` will
   * be applied.
   */
  heading?: string | React.ReactNode

  /**
   * Sets the content of the subtitle element.
   * You can pass a ReactNode or string to this prop.
   * When a string is passed the default DSText styling of
   * `size: body-secondary` and `color: text-tertiary` will
   * be applied.
   */
  subheading?: string | React.ReactNode

  /**
   * The content of the Foyer Card, displayed below the
   * optional heading & subheading.
   */
  children?: React.ReactNode

  /**
   * When true, disables the default background color.
   * @default false
   */
  noBackgroundColor?: boolean

  /**
   * When true, disables the default shadow.
   * @default false
   */
  noShadow?: boolean

  /**
   * When true, disables the default border radius on the
   * `wrapper` div, so you can set a different one via
   * `classNames.wrapper`.
   * @default false
   */
  noWrapperBorderRadius?: boolean

  /**
   * When true, disables the default padding on the `wrapper`
   * div, so you can set a different one via `classNames.wrapper`.
   * @default false
   */
  noWrapperPadding?: boolean

  /**
   * If set, this will be rendered above (visually) & under
   * (layer-wise) the top of the DSFoyerCard in a little
   * pop-up looking thing. This is meant to be used for
   * not-that-important information, partially because it is
   * not displayed on mobile.
   */
  topToastMessage?: TDSFoyerCardTopToastMessage

  /**
   * An optional right pane can extend the content of the
   * DSFoyerCard. It will be as tall as the main card and
   * has a designated background color and border. Just like
   * the `topToastMessage`, this is meant for secondary
   * content, and it will not display on mobile.
   */
  rightPane?: {
    /**
     * The content to be placed inside the right pane next
     * to the main card.
     */
    content: React.ReactNode

    /**
     * Set this to a pixel value (e.g. '900px') to be used
     * in a media query that will hide `rightPane.content`
     * on screens smaller than this width.
     */
    minimumScreenWidth: `${number}px`
  }
}
