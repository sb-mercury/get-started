import {Badge} from '@/components/ui/badge'
import {DSButton} from '@/components/ui/ds-button'
import {Icon} from '@/components/ui/icon'
import {faCheck, faGear} from '@/icons'
import {useEffect, useRef, useState} from 'react'

const FEATURES = ['Recurring invoicing', '$0/ACH debit transaction', 'Invoicing API']

export function MercuryProBadge() {
  const [open, setOpen] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setOpen(true)
  }

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="mercury-pro-badge-wrapper"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Badge
        type="pro"
        hasIcon
        icon={
          <Icon
            icon={faGear}
            size="small"
            style={{color: 'var(--purple-magic-600)'}}
          />
        }
      >
        Mercury Pro
      </Badge>

      {open && (
        <div className="mercury-pro-popover">
          <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
            Your Plan
          </span>
          <h3 className="text-title-secondary m-0" style={{marginTop: 4}}>
            Mercury Pro
          </h3>
          <p
            className="text-body m-0"
            style={{color: 'var(--ds-text-secondary)', marginTop: 12}}
          >
            Simplified finances with enhanced invoicing power and more.
          </p>
          <ul className="mercury-pro-features">
            {FEATURES.map(feature => (
              <li key={feature} className="mercury-pro-feature-item">
                <Icon
                  icon={faCheck}
                  size="small"
                  style={{color: 'var(--purple-magic-600)'}}
                />
                <span className="text-body">{feature}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3" style={{marginTop: 20}}>
            <DSButton variant="secondary" size="small">
              View plans
            </DSButton>
            <DSButton variant="primary" size="small">
              View all features
            </DSButton>
          </div>
        </div>
      )}
    </div>
  )
}
