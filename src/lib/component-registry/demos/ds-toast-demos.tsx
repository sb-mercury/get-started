import DSToast from '@/design-system/DSToast/DSToast'
import React from 'react'
import demoStyles from './ds-toast-demos.module.css'

export function DSToastDefaultDemo() {
  const [visible, setVisible] = React.useState(false)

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
        onClick={() => setVisible(true)}
      >
        Show Toast
      </button>
      {visible && (
        <DSToast
          message="Changes saved successfully"
          onHidden={() => setVisible(false)}
        />
      )}
    </div>
  )
}

export function DSToastWithIconDemo() {
  return (
    <div className="flex flex-col gap-4 p-4" style={{minHeight: 200}}>
      <div className="flex flex-col gap-2" style={{position: 'relative'}}>
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-secondary)',
          }}
        >
          Success (greenCheck)
        </span>
        <DSToast
          message="Transfer completed"
          icon="greenCheck"
          toastDurationMs="infinite"
          className={demoStyles.inlineToast}
        />
      </div>

      <div className="flex flex-col gap-2" style={{position: 'relative'}}>
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-secondary)',
          }}
        >
          Error (redError)
        </span>
        <DSToast
          message="Something went wrong"
          icon="redError"
          toastDurationMs="infinite"
          className={demoStyles.inlineToast}
        />
      </div>

      <div className="flex flex-col gap-2" style={{position: 'relative'}}>
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-secondary)',
          }}
        >
          Loading (whiteSpin)
        </span>
        <DSToast
          message="Processing..."
          icon="whiteSpin"
          toastDurationMs="infinite"
          className={demoStyles.inlineToast}
        />
      </div>
    </div>
  )
}

export function DSToastWithActionDemo() {
  const [visible, setVisible] = React.useState(false)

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
        onClick={() => setVisible(true)}
      >
        Show Toast with Action
      </button>
      {visible && (
        <DSToast
          message="Email archived"
          icon="greenCheck"
          actionButtonProps={{
            text: 'Undo',
            onClick: () => setVisible(false),
          }}
          onHidden={() => setVisible(false)}
        />
      )}
    </div>
  )
}

export const dsToastVariantComponents: Record<string, React.ComponentType> = {
  Default: DSToastDefaultDemo,
  'With Icons': DSToastWithIconDemo,
  'With Action': DSToastWithActionDemo,
}
