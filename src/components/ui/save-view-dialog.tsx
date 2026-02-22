'use client'

import {Chip} from '@/components/ui/chip'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import DSButton from '@/design-system/DSButton/DSButton'
import classnames from 'classnames'
import {useEffect, useState} from 'react'

export interface SaveViewDialogProps {
  /** Whether the dialog is open */
  open: boolean
  /** Callback when open state should change */
  onOpenChange: (open: boolean) => void
  /** Human-readable labels for currently applied filters (shown as chips) */
  appliedFilters: string[]
  /** Callback when user confirms save with a name */
  onSave: (name: string) => void
  /** Additional className for the content */
  className?: string
}

/**
 * Modal for saving the current filter state as a named Data View.
 * Shows applied filter chips and a name input; Cancel and Save actions.
 */
export function SaveViewDialog({
  open,
  onOpenChange,
  appliedFilters,
  onSave,
  className,
}: SaveViewDialogProps) {
  const [name, setName] = useState('')

  // Reset name when dialog opens
  useEffect(() => {
    if (open) {
      setName('')
    }
  }, [open])

  const handleSave = () => {
    const trimmed = name.trim()
    if (trimmed) {
      onSave(trimmed)
      onOpenChange(false)
    }
  }

  const handleOpenChange = (next: boolean) => {
    if (!next) setName('')
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className={classnames('save-view-dialog', className)}
        onPointerDownOutside={e => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Save view</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          {/* Filters applied */}
          <div className="flex flex-col gap-2">
            <span
              className="text-label text-body"
              style={{color: 'var(--ds-text-secondary)'}}
            >
              Filters applied
            </span>
            <div className="flex flex-wrap gap-2">
              {appliedFilters.length > 0 ? (
                appliedFilters.map(label => (
                  <Chip
                    key={label}
                    label={label}
                    variant="default"
                    trailingAction="none"
                  />
                ))
              ) : (
                <span
                  className="text-body-sm"
                  style={{color: 'var(--ds-text-tertiary)'}}
                >
                  No filters applied
                </span>
              )}
            </div>
          </div>

          {/* Name view */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="save-view-name"
              className="text-label"
              style={{
                color: 'var(--ds-text-secondary)',
                fontFamily: 'var(--ds-font-family-text)',
              }}
            >
              Name view
            </label>
            <input
              id="save-view-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleSave()
              }}
              placeholder="e.g. Monthly Burn"
              className="ds-input"
              autoFocus
              aria-label="Name for this view"
            />
          </div>
        </div>

        <DialogFooter>
          <DSButton
            variant={{style: 'secondary', size: 'small'}}
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </DSButton>
          <DSButton
            variant={{style: 'primary', size: 'small'}}
            onClick={handleSave}
            disabled={!name.trim()}
          >
            Save
          </DSButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
