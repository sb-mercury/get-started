import DSButton from '@/design-system/DSButton/DSButton'
import DSModal from '@/design-system/DSModal/DSModal'
import DSModalButtonContainer from '@/design-system/DSModal/DSModalButtonContainer/DSModalButtonContainer'
import DSModalDialog from '@/design-system/DSModal/DSModalDialog/DSModalDialog'
import DSModalForm from '@/design-system/DSModal/DSModalForm/DSModalForm'
import DSModalSplitForm from '@/design-system/DSModal/DSModalSplitForm/DSModalSplitForm'
import DSText from '@/design-system/DSText/DSText'
import {faGear} from '@fortawesome/pro-regular-svg-icons'
import React from 'react'

/* ------------------------------------------------------------------ */
/*  Sizes                                                              */
/* ------------------------------------------------------------------ */

export function DSModalSizesDemo() {
  const [openSmall, setOpenSmall] = React.useState(false)
  const [openMedium, setOpenMedium] = React.useState(false)
  const [openLarge, setOpenLarge] = React.useState(false)
  const [openXLarge, setOpenXLarge] = React.useState(false)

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
      <div className="flex items-center gap-3 flex-wrap">
        <button
          type="button"
          className="text-body-demi"
          style={triggerStyle}
          onClick={() => setOpenSmall(true)}
        >
          Small
        </button>
        <button
          type="button"
          className="text-body-demi"
          style={triggerStyle}
          onClick={() => setOpenMedium(true)}
        >
          Medium
        </button>
        <button
          type="button"
          className="text-body-demi"
          style={triggerStyle}
          onClick={() => setOpenLarge(true)}
        >
          Large
        </button>
        <button
          type="button"
          className="text-body-demi"
          style={triggerStyle}
          onClick={() => setOpenXLarge(true)}
        >
          XLarge
        </button>
      </div>

      {openSmall && (
        <DSModal size="small" onRequestClose={() => setOpenSmall(false)}>
          <DSText size="body-default" color="text-default">
            This is a <strong>small</strong> modal (400 px).
          </DSText>
          <div style={{marginTop: 16}}>
            <DSButton
              variant={{style: 'secondary', size: 'small'}}
              onClick={() => setOpenSmall(false)}
            >
              Close
            </DSButton>
          </div>
        </DSModal>
      )}

      {openMedium && (
        <DSModal size="medium" onRequestClose={() => setOpenMedium(false)}>
          <DSText size="body-default" color="text-default">
            This is a <strong>medium</strong> modal (540 px).
          </DSText>
          <div style={{marginTop: 16}}>
            <DSButton
              variant={{style: 'secondary', size: 'small'}}
              onClick={() => setOpenMedium(false)}
            >
              Close
            </DSButton>
          </div>
        </DSModal>
      )}

      {openLarge && (
        <DSModal size="large" onRequestClose={() => setOpenLarge(false)}>
          <DSText size="body-default" color="text-default">
            This is a <strong>large</strong> modal (680 px).
          </DSText>
          <div style={{marginTop: 16}}>
            <DSButton
              variant={{style: 'secondary', size: 'small'}}
              onClick={() => setOpenLarge(false)}
            >
              Close
            </DSButton>
          </div>
        </DSModal>
      )}

      {openXLarge && (
        <DSModal size="xLarge" onRequestClose={() => setOpenXLarge(false)}>
          <DSText size="body-default" color="text-default">
            This is an <strong>extra-large</strong> modal (900 px).
          </DSText>
          <div style={{marginTop: 16}}>
            <DSButton
              variant={{style: 'secondary', size: 'small'}}
              onClick={() => setOpenXLarge(false)}
            >
              Close
            </DSButton>
          </div>
        </DSModal>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Dialog                                                             */
/* ------------------------------------------------------------------ */

export function DSModalDialogDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-4 p-4">
      <button
        type="button"
        className="text-body-demi"
        style={{
          padding: '8px 16px',
          borderRadius: 'var(--ds-border-radius-medium)',
          border: '1px solid var(--ds-border-default)',
          background: 'var(--ds-background-default)',
          cursor: 'pointer',
          width: 'fit-content',
        }}
        onClick={() => setOpen(true)}
      >
        Open Dialog
      </button>

      {open && (
        <DSModalDialog
          title="Confirm action"
          onRequestClose={() => setOpen(false)}
          controlsProps={{
            confirmText: 'Confirm',
            onConfirm: () =>
              new Promise(resolve => {
                setTimeout(resolve, 1000)
              }),
            onConfirmSuccess: () => setOpen(false),
          }}
        >
          <DSText size="body-default" color="text-secondary">
            Are you sure you want to proceed?
          </DSText>
        </DSModalDialog>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Destructive Dialog                                                 */
/* ------------------------------------------------------------------ */

export function DSModalDialogDestructiveDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-4 p-4">
      <button
        type="button"
        className="text-body-demi"
        style={{
          padding: '8px 16px',
          borderRadius: 'var(--ds-border-radius-medium)',
          border: '1px solid var(--ds-border-default)',
          background: 'var(--ds-background-default)',
          cursor: 'pointer',
          width: 'fit-content',
        }}
        onClick={() => setOpen(true)}
      >
        Open Destructive Dialog
      </button>

      {open && (
        <DSModalDialog
          title="Delete item"
          onRequestClose={() => setOpen(false)}
          controlsProps={{
            destructive: true,
            confirmText: 'Delete',
            onConfirm: () =>
              new Promise(resolve => {
                setTimeout(resolve, 1000)
              }),
            onConfirmSuccess: () => setOpen(false),
          }}
        >
          <DSText size="body-default" color="text-secondary">
            This action cannot be undone.
          </DSText>
        </DSModalDialog>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Form                                                               */
/* ------------------------------------------------------------------ */

export function DSModalFormDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-4 p-4">
      <button
        type="button"
        className="text-body-demi"
        style={{
          padding: '8px 16px',
          borderRadius: 'var(--ds-border-radius-medium)',
          border: '1px solid var(--ds-border-default)',
          background: 'var(--ds-background-default)',
          cursor: 'pointer',
          width: 'fit-content',
        }}
        onClick={() => setOpen(true)}
      >
        Open Form Modal
      </button>

      {open && (
        <DSModalForm
          title="Edit profile"
          subHeading="Update your personal information"
          showCloseIcon
          size="medium"
          onRequestClose={() => setOpen(false)}
        >
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <DSText size="body-default" color="text-default">
              Form fields would go here. This is placeholder content demonstrating
              the DSModalForm layout with a title, sub-heading, and close icon.
            </DSText>
            <DSText size="body-secondary" color="text-secondary">
              The form body can contain any content including inputs, selects, and
              other interactive elements.
            </DSText>
          </div>
          <DSModalButtonContainer layoutStyle="right-align">
            <DSButton
              variant={{style: 'secondary', size: 'large'}}
              onClick={() => setOpen(false)}
            >
              Cancel
            </DSButton>
            <DSButton
              variant={{style: 'primary', size: 'large'}}
              onClick={() => setOpen(false)}
            >
              Save
            </DSButton>
          </DSModalButtonContainer>
        </DSModalForm>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Split Form                                                         */
/* ------------------------------------------------------------------ */

export function DSModalSplitFormDemo() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col gap-4 p-4">
      <button
        type="button"
        className="text-body-demi"
        style={{
          padding: '8px 16px',
          borderRadius: 'var(--ds-border-radius-medium)',
          border: '1px solid var(--ds-border-default)',
          background: 'var(--ds-background-default)',
          cursor: 'pointer',
          width: 'fit-content',
        }}
        onClick={() => setOpen(true)}
      >
        Open Split Form Modal
      </button>

      {open && (
        <DSModalSplitForm
          title="SETTINGS"
          size="large"
          showCloseIcon
          iconProps={{icon: faGear}}
          onRequestClose={() => setOpen(false)}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              minHeight: 300,
            }}
          >
            <div
              style={{
                flex: '1 1 50%',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <DSText size="title-minor" color="text-title">
                Left column
              </DSText>
              <DSText size="body-default" color="text-secondary">
                Navigation or category list goes here. The split form uses a two-tone
                background via cardDivider.
              </DSText>
            </div>
            <div
              style={{
                flex: '1 1 50%',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <DSText size="title-minor" color="text-title">
                Right column
              </DSText>
              <DSText size="body-default" color="text-secondary">
                Detail content or form fields go here. Each half has its own
                background color.
              </DSText>
            </div>
          </div>
        </DSModalSplitForm>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Variant map                                                        */
/* ------------------------------------------------------------------ */

export const dsModalVariantComponents: Record<string, React.ComponentType> = {
  Sizes: DSModalSizesDemo,
  Dialog: DSModalDialogDemo,
  'Destructive Dialog': DSModalDialogDestructiveDemo,
  Form: DSModalFormDemo,
  'Split Form': DSModalSplitFormDemo,
}
