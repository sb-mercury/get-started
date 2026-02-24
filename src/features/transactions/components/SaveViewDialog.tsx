import DSButton from '@/design-system/DSButton/DSButton'
import {DSChip} from '@/design-system/DSChip/DSChip'
import DSModalButtonContainer from '@/design-system/DSModal/DSModalButtonContainer/DSModalButtonContainer'
import DSModalForm from '@/design-system/DSModal/DSModalForm/DSModalForm'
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

  const handleClose = () => {
    setName('')
    onOpenChange(false)
  }

  if (!open) {
    return null
  }

  return (
    <DSModalForm title="Save view" onRequestClose={handleClose} size="small">
      <div className="flex flex-col gap-4">
        {/* Filters applied */}
        <div className="flex flex-col gap-2">
          <span className="text-label" style={{color: 'var(--ds-text-secondary)'}}>
            Filters applied
          </span>
          <div className="flex flex-wrap gap-2">
            {appliedFilters.length > 0 ? (
              appliedFilters.map(label => <DSChip key={label} label={label} />)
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
              if (e.key === 'Enter') {
                handleSave()
              }
            }}
            placeholder="e.g. Monthly Burn"
            className="ds-input"
            autoFocus
            aria-label="Name for this view"
          />
        </div>
      </div>

      <DSModalButtonContainer layoutStyle="right-align">
        <DSButton
          variant={{style: 'secondary', size: 'small'}}
          onClick={handleClose}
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
      </DSModalButtonContainer>
    </DSModalForm>
  )
}
