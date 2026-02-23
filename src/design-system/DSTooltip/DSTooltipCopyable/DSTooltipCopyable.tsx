import DSUnstyledButton from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import {DSTooltipCopyableBase} from '@/design-system/DSTooltip/DSTooltipCopyable/DSTooltipCopyableBase/DSTooltipCopyableBase'
import type {IDSTooltipCopyableSharedProps} from '@/design-system/DSTooltip/DSTooltipCopyable/DSTooltipCopyableBase/DSTooltipCopyableBase'
import type {IDSTooltipProps} from '@/design-system/DSTooltip/types'
import type React from 'react'

export interface IDSTooltipCopyableProps extends IDSTooltipCopyableSharedProps {
  className?: string
  tooltipProps?: Partial<Omit<IDSTooltipProps, 'tooltipText' | 'isChildFocusable'>>
  children?: React.ReactNode
}

export const DSTooltipCopyable = ({
  className,
  children,
  tooltipProps,
  ...wrapperProps
}: IDSTooltipCopyableProps) => {
  return (
    <DSTooltipCopyableBase
      {...wrapperProps}
      tooltipProps={{...tooltipProps, isChildFocusable: true}}
    >
      {({performCopy}) => (
        <DSUnstyledButton
          className={className}
          style={{
            color: 'var(--ds-text-link)',
            font: 'inherit',
          }}
          onClick={() => {
            void performCopy()
          }}
        >
          {children}
        </DSUnstyledButton>
      )}
    </DSTooltipCopyableBase>
  )
}
