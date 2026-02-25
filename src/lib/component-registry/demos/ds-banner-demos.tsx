import DSBanner from '@/design-system/DSBanner/DSBanner'
import {
  faCircleCheck,
  faCircleExclamation,
  faTriangleExclamation,
} from '@fortawesome/pro-solid-svg-icons'

export function DSBannerDefaultDemo() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Default
        </span>
        <DSBanner text="Your account is being reviewed. This usually takes 1-2 business days." />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Important
        </span>
        <DSBanner
          type="important"
          text="A new version of the dashboard is available. Refresh to update."
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Warning
        </span>
        <DSBanner
          type="warning"
          icon={faTriangleExclamation}
          text="Your card will expire in 7 days. Please update your payment method."
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Alert
        </span>
        <DSBanner
          type="alert"
          icon={faCircleExclamation}
          text="Transaction failed. Please check your account balance."
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          No Icon
        </span>
        <DSBanner
          icon={null}
          text="Wire transfers are processed within 1-3 business days."
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Custom Icon
        </span>
        <DSBanner
          icon={faCircleCheck}
          text="Your transfer has been scheduled successfully."
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          No Border Radius
        </span>
        <DSBanner noBorderRadius text="This banner has no border radius." />
      </div>
    </div>
  )
}
