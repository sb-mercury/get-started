import type {
  TooltipAnchorProps,
  TooltipProps,
  TooltipStoreState,
} from '@ariakit/react'
import type React from 'react'

export interface IDSTooltipProps extends Omit<
  React.HTMLAttributes<HTMLDivElement | HTMLSpanElement>,
  'className' | 'children'
> {
  tooltipText: React.ReactNode
  children?: string | (TooltipAnchorProps['children'] & TooltipAnchorProps['render'])
  classNames?: {
    tooltipBubble?: string
    tooltipAnchor?: string
  }
  disableTooltip?: boolean
  tooltipArrowHidden?: boolean
  maxWidth?: string
  anchorRef?: React.RefObject<HTMLElement>
  tooltipPlacement?: TDSTooltipPlacement
  isChildFocusable?: boolean
  tooltipGutter?: number
  defaultOpen?: boolean
  onTooltipOpen?: () => void
  onTooltipClose?: () => void
  anchorRect?: ReturnType<Required<TooltipProps>['getAnchorRect']>
  open?: boolean
  unmountOnHide?: boolean
}

export type TDSTooltipPlacement = TooltipStoreState['placement']
