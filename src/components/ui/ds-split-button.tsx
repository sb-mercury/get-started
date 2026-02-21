'use client'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {Icon} from '@/components/ui/icon'
import {faChevronDown} from '@/icons'
import classnames from 'classnames'
import React from 'react'

export interface DSSplitButtonProps {
  children: React.ReactNode
  leadingIcon?: React.ReactNode
  onPrimaryClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  dropdownContent: React.ReactNode
  disabled?: boolean
  className?: string
}

function DSSplitButton({
  children,
  leadingIcon,
  onPrimaryClick,
  dropdownContent,
  disabled = false,
  className,
}: DSSplitButtonProps) {
  const [open, setOpen] = React.useState(false)

  const hasIcon = !!leadingIcon

  return (
    <div className={classnames('ds-split-btn', className)}>
      <button
        type="button"
        className={classnames(
          'ds-split-btn-action text-body',
          hasIcon && 'ds-split-btn-action--has-icon',
        )}
        onClick={onPrimaryClick}
        disabled={disabled}
      >
        {leadingIcon && (
          <span className="ds-split-btn-action-icon">{leadingIcon}</span>
        )}
        <span>{children}</span>
      </button>
      <span className="ds-split-btn-divider" aria-hidden="true" />
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="ds-split-btn-trigger"
            disabled={disabled}
            aria-haspopup="menu"
            aria-expanded={open}
          >
            <Icon
              icon={faChevronDown}
              size="small"
              className="ds-split-btn-icon"
              style={{color: 'inherit'}}
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          sideOffset={4}
          className="ds-split-btn-menu"
        >
          {dropdownContent}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export {DSSplitButton}
