import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {isNotNil} from 'ramda'

/** Valid HTML elements that DSChip can render as */
export type TDSChipElement = 'div' | 'button'

/** Maps chip element types to their corresponding HTMLElement types */
export type TDSChipElementTypeMap = Pick<HTMLElementTagNameMap, TDSChipElement>

/** FontAwesome icon type for chip icons */
export type TDSChipIcon = IconDefinition

/**
 * Configuration object for a control icon with optional action.
 * DSChip applies its own styling and, when `action` is set, turns the
 * icon into a button.
 */
export type TDSChipControlIconConfig = {
  /** The icon to display in the control element. */
  icon: TDSChipIcon

  /**
   * Optional action to trigger when the user clicks the icon.
   * If provided, the icon becomes an interactive secondary button.
   */
  action?: {
    /** Accessible label for the control button. */
    ariaLabel: string
    /** Callback triggered on click. */
    onClick: () => void
  }
}

/**
 * Control element for the chip trailing position.
 *
 * Prefer the config object with a FontAwesome icon — DSChip handles
 * styling and behavior. The ReactElement option is an escape hatch for
 * internal DS components that need custom control elements.
 */
export type TDSChipControlIcon = TDSChipControlIconConfig | React.ReactElement

/**
 * Type guard to check if a control icon value is a configuration object.
 */
export const isControlIconConfig = (
  value?: TDSChipControlIcon,
): value is TDSChipControlIconConfig => {
  return typeof value === 'object' && isNotNil(value) && 'icon' in value
}

export type TDSChipBaseProps = {
  /**
   * Whether this chip is in an active or selected state.
   * @default false
   */
  active?: boolean

  /** Custom class names for specific elements within the chip. */
  classNames?: {
    /** CSS class for the outer chip wrapper `span`. */
    wrapper?: string
    /** CSS class for the main element (`div` or `button`). */
    mainElement?: string
    /** CSS class for the label's `DSText` element. */
    label?: string
  }

  /**
   * Optional control element for the right side.
   * Prefer the config object — DSChip handles styling and behavior.
   */
  controlIcon?: TDSChipControlIcon

  /** Optional decorative icon on the left side. */
  decorativeIcon?: TDSChipIcon

  /**
   * Whether the chip is disabled.
   * @default false
   */
  disabled?: boolean

  /** The human-readable content to display within the chip. */
  label: React.ReactNode

  /**
   * Whether text should be truncated at 140px with ellipsis.
   * @default false
   */
  truncate?: boolean
}

/** Polymorphic props extending HTML attributes based on element type */
export interface TDSChipBasePolymorphicProps<
  Element extends TDSChipElement = 'div',
> extends Omit<
  React.HTMLAttributes<TDSChipElementTypeMap[Element]>,
  keyof TDSChipBaseProps | 'as' | 'className' | 'data-testid' | 'children'
> {
  /**
   * The HTML element to render as for the main chip content.
   * Use 'button' for interactive chips, 'div' for static display.
   * @default 'div'
   */
  as?: Element
}

export interface TDSChipProps<Element extends TDSChipElement = 'div'>
  extends TDSChipBaseProps, TDSChipBasePolymorphicProps<Element> {}
