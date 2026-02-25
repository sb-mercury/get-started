import DSButton from '@/design-system/DSButton/DSButton'
import DSFullScreenModal from '@/design-system/DSFullScreenModal/DSFullScreenModal'
import DSFullScreenModalSidebar from '@/design-system/DSFullScreenModal/DSFullScreenModalSidebar'
import DSFullScreenModalSuccess from '@/design-system/DSFullScreenModal/DSFullScreenModalSuccess'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import DSText from '@/design-system/DSText/DSText'
import React from 'react'

/* ------------------------------------------------------------------ */
/*  Standard (with sidebar)                                            */
/* ------------------------------------------------------------------ */

export function DSFullScreenModalStandardDemo() {
  const [open, setOpen] = React.useState(false)

  const triggerStyle: React.CSSProperties = {
    padding: '8px 16px',
    borderRadius: 'var(--ds-border-radius-medium)',
    border: '1px solid var(--ds-border-default)',
    background: 'var(--ds-background-default)',
    cursor: 'pointer',
    width: 'fit-content',
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <button
        type="button"
        className="text-body-demi"
        style={triggerStyle}
        onClick={() => setOpen(true)}
      >
        Open Standard Full Screen Modal
      </button>

      {open && (
        <DSFullScreenModal
          onRequestClose={() => setOpen(false)}
          sidebar={
            <DSFullScreenModalSidebar>
              <DSTabBar
                orderedHumanChoices={
                  {
                    recipient: 'Select recipient',
                    amount: 'Enter amount',
                    review: 'Review & send',
                  } as Record<string, string>
                }
                selected="amount"
                vertical
                sequential
              />
            </DSFullScreenModalSidebar>
          }
        >
          <div className="flow-page-wrapper standard">
            <DSText tag="h2" size="title-main" className="flow-page-title">
              Enter amount
            </DSText>
            <DSText
              tag="p"
              size="body-default"
              color="text-secondary"
              className="flow-page-subtitle"
            >
              How much would you like to send?
            </DSText>
            <div style={{marginTop: 24}}>
              <DSButton
                variant={{style: 'primary', size: 'large'}}
                onClick={() => setOpen(false)}
              >
                Continue
              </DSButton>
            </div>
          </div>
        </DSFullScreenModal>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Chromeless (no sidebar)                                            */
/* ------------------------------------------------------------------ */

export function DSFullScreenModalChromelessDemo() {
  const [open, setOpen] = React.useState(false)

  const triggerStyle: React.CSSProperties = {
    padding: '8px 16px',
    borderRadius: 'var(--ds-border-radius-medium)',
    border: '1px solid var(--ds-border-default)',
    background: 'var(--ds-background-default)',
    cursor: 'pointer',
    width: 'fit-content',
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <button
        type="button"
        className="text-body-demi"
        style={triggerStyle}
        onClick={() => setOpen(true)}
      >
        Open Chromeless Full Screen Modal
      </button>

      {open && (
        <DSFullScreenModal onRequestClose={() => setOpen(false)}>
          <div className="flow-page-wrapper standard">
            <DSText tag="h2" size="title-main" className="flow-page-title">
              Select a recipient
            </DSText>
            <DSText
              tag="p"
              size="body-default"
              color="text-secondary"
              className="flow-page-subtitle"
            >
              Choose who you would like to send money to.
            </DSText>
            <div style={{marginTop: 24}}>
              <DSButton
                variant={{style: 'primary', size: 'large'}}
                onClick={() => setOpen(false)}
              >
                Continue
              </DSButton>
            </div>
          </div>
        </DSFullScreenModal>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Success                                                            */
/* ------------------------------------------------------------------ */

export function DSFullScreenModalSuccessDemo() {
  const [open, setOpen] = React.useState(false)

  const triggerStyle: React.CSSProperties = {
    padding: '8px 16px',
    borderRadius: 'var(--ds-border-radius-medium)',
    border: '1px solid var(--ds-border-default)',
    background: 'var(--ds-background-default)',
    cursor: 'pointer',
    width: 'fit-content',
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <button
        type="button"
        className="text-body-demi"
        style={triggerStyle}
        onClick={() => setOpen(true)}
      >
        Open Success Full Screen Modal
      </button>

      {open && (
        <DSFullScreenModalSuccess onRequestClose={() => setOpen(false)}>
          <div className="flow-success-wrapper">
            <DSText tag="h2" size="title-main" className="flow-success-title">
              Payment sent
            </DSText>
            <div className="flow-success-card">
              <div className="flow-success-card-header">
                <DSText size="body-default" color="text-secondary">
                  Amount
                </DSText>
                <DSText size="title-secondary" className="flow-success-amount">
                  $1,250.00
                </DSText>
              </div>
            </div>
            <div
              className="flow-success-actions"
              style={{
                display: 'flex',
                gap: 12,
              }}
            >
              <DSButton
                variant={{
                  style: 'secondary',
                  size: 'large',
                }}
                onClick={() => setOpen(false)}
              >
                Done
              </DSButton>
              <DSButton
                variant={{
                  style: 'primary',
                  size: 'large',
                }}
                onClick={() => setOpen(false)}
              >
                Send another
              </DSButton>
            </div>
          </div>
        </DSFullScreenModalSuccess>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Variant map                                                        */
/* ------------------------------------------------------------------ */

export const dsFullScreenModalVariantComponents: Record<
  string,
  React.ComponentType
> = {
  Standard: DSFullScreenModalStandardDemo,
  Chromeless: DSFullScreenModalChromelessDemo,
  Success: DSFullScreenModalSuccessDemo,
}
