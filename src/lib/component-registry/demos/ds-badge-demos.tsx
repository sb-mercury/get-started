import DSBadge from '@/design-system/DSBadge/DSBadge'
import {faCircle} from '@fortawesome/pro-regular-svg-icons'

export function DSBadgeAllTypesDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Standard Types
        </span>
        <div className="flex items-center gap-3 flex-wrap">
          <DSBadge badgeType="neutral" label="Neutral" />
          <DSBadge badgeType="pearl" label="Pearl" />
          <DSBadge badgeType="highlight" label="Highlight" />
          <DSBadge badgeType="success" label="Success" />
          <DSBadge badgeType="warning" label="Warning" />
          <DSBadge badgeType="error" label="Error" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Transaction States
        </span>
        <div className="flex items-center gap-3 flex-wrap">
          <DSBadge badgeType="pending" label="Pending" />
          <DSBadge badgeType="failed" label="Failed" />
          <DSBadge badgeType="cancelled" label="Cancelled" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          User Roles
        </span>
        <div className="flex items-center gap-3 flex-wrap">
          <DSBadge badgeType="user-role" label="User Role" />
          <DSBadge badgeType="locked" label="Locked" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          With Icons
        </span>
        <div className="flex items-center gap-3 flex-wrap">
          <DSBadge
            badgeType="success"
            label="Active"
            icon={{definition: faCircle, className: ''}}
          />
          <DSBadge
            badgeType="error"
            label="Overdue"
            icon={{definition: faCircle, className: ''}}
          />
          <DSBadge
            badgeType="warning"
            label="Review"
            icon={{definition: faCircle, className: ''}}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Hovered State
        </span>
        <div className="flex items-center gap-3 flex-wrap">
          <DSBadge badgeType="neutral" label="Neutral" hovered />
          <DSBadge badgeType="success" label="Success" hovered />
          <DSBadge badgeType="error" label="Error" hovered />
          <DSBadge badgeType="pending" label="Pending" hovered />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Truncated Text
        </span>
        <div className="flex items-center gap-3">
          <DSBadge
            badgeType="neutral"
            label="This is a very long badge label that should truncate"
            truncateText
          />
        </div>
      </div>
    </div>
  )
}
