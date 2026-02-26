import {Icon} from '@/components/ui/icon'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import DSHStack from '@/design-system/DSHStack/DSHStack'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import DSStack from '@/design-system/DSStack/DSStack'
import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {
  faBuildingColumns,
  faCreditCard,
  faFileContract,
  faLock,
  faMoneyBillTransfer,
  faShieldCheck,
  faUserCheck,
  faUserGroup,
} from '@fortawesome/pro-regular-svg-icons'
import {useState} from 'react'

type BadgeType = 'highlight' | 'success' | 'warning' | 'neutral' | 'pearl'

interface OnboardingTask {
  id: string
  title: string
  description: string
  category: string
  categoryType: BadgeType
  icon: IconDefinition
  defaultCompleted: boolean
}

const ONBOARDING_TASKS: OnboardingTask[] = [
  {
    id: 'verify-identity',
    title: 'Verify your identity',
    description: 'Upload a government-issued ID to verify your account ownership.',
    category: 'Security',
    categoryType: 'warning',
    icon: faUserCheck,
    defaultCompleted: true,
  },
  {
    id: 'company-details',
    title: 'Add your company details',
    description: 'Provide your EIN, business address, and formation documents.',
    category: 'Account',
    categoryType: 'highlight',
    icon: faFileContract,
    defaultCompleted: true,
  },
  {
    id: 'link-bank',
    title: 'Link an external bank account',
    description: 'Connect an outside bank account for transfers and funding.',
    category: 'Account',
    categoryType: 'highlight',
    icon: faBuildingColumns,
    defaultCompleted: true,
  },
  {
    id: 'invite-team',
    title: 'Invite your team',
    description: 'Add team members and assign roles and permissions.',
    category: 'Team',
    categoryType: 'pearl',
    icon: faUserGroup,
    defaultCompleted: false,
  },
  {
    id: 'two-factor',
    title: 'Set up two-factor authentication',
    description:
      'Secure your account with an authenticator app or SMS verification.',
    category: 'Security',
    categoryType: 'warning',
    icon: faShieldCheck,
    defaultCompleted: false,
  },
  {
    id: 'debit-card',
    title: 'Issue your first debit card',
    description: 'Order a physical or virtual Mercury debit card.',
    category: 'Cards',
    categoryType: 'neutral',
    icon: faCreditCard,
    defaultCompleted: false,
  },
  {
    id: 'payment-approvals',
    title: 'Configure payment approvals',
    description:
      'Set up approval workflows for outgoing payments above a threshold.',
    category: 'Payments',
    categoryType: 'success',
    icon: faLock,
    defaultCompleted: false,
  },
  {
    id: 'first-payment',
    title: 'Make your first payment',
    description: 'Send a domestic ACH or wire payment to a recipient.',
    category: 'Payments',
    categoryType: 'success',
    icon: faMoneyBillTransfer,
    defaultCompleted: false,
  },
]

export function Onboarding() {
  const [completed, setCompleted] = useState<Set<string>>(() => {
    const initial = new Set<string>()
    for (const task of ONBOARDING_TASKS) {
      if (task.defaultCompleted) {
        initial.add(task.id)
      }
    }
    return initial
  })

  const completedCount = completed.size
  const totalCount = ONBOARDING_TASKS.length
  const progressPercent = (completedCount / totalCount) * 100

  const toggleTask = (taskId: string) => {
    setCompleted(prev => {
      const next = new Set(prev)
      if (next.has(taskId)) {
        next.delete(taskId)
      } else {
        next.add(taskId)
      }
      return next
    })
  }

  return (
    <DSStack gap="space-200">
      <DSPageHeader title="Onboarding" />

      {/* Progress summary */}
      <DSStack gap="space-75">
        <DSHStack gap="space-50" justifyContent="space-between">
          <DSText size="body-default" color="text-secondary">
            {completedCount} of {totalCount} tasks complete
          </DSText>
          <DSText size="body-secondary-demi" color="text-secondary">
            {Math.round(progressPercent)}%
          </DSText>
        </DSHStack>

        {/* Progress bar */}
        <div
          style={{
            width: '100%',
            height: 6,
            borderRadius: 3,
            backgroundColor: 'var(--ds-background-secondary)',
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              borderRadius: 3,
              backgroundColor: 'var(--ds-background-primary)',
              transition: 'width 300ms ease',
            }}
          />
        </div>
      </DSStack>

      {/* Task list */}
      <DSStack gap="space-50">
        {ONBOARDING_TASKS.map(task => {
          const isCompleted = completed.has(task.id)
          return (
            <div
              key={task.id}
              role="button"
              tabIndex={0}
              onClick={() => toggleTask(task.id)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  toggleTask(task.id)
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 16,
                padding: '16px 20px',
                borderRadius: 'var(--ds-border-radius-medium)',
                border: '1px solid var(--ds-border-default)',
                cursor: 'pointer',
                transition: 'background-color 150ms ease, border-color 150ms ease',
                backgroundColor: isCompleted
                  ? 'var(--ds-background-secondary)'
                  : 'var(--ds-background-default)',
                opacity: isCompleted ? 0.7 : 1,
              }}
            >
              {/* Checkbox */}
              <div style={{paddingTop: 2, flexShrink: 0}}>
                <DSCheckbox
                  checked={isCompleted}
                  onClick={e => e.stopPropagation()}
                  onChange={() => toggleTask(task.id)}
                />
              </div>

              {/* Icon */}
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 'var(--ds-border-radius-medium)',
                  backgroundColor: 'var(--ds-background-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon icon={task.icon} style={{color: 'var(--ds-icon-secondary)'}} />
              </div>

              {/* Content */}
              <DSStack gap="space-25" style={{flex: 1, minWidth: 0}}>
                <DSHStack gap="space-50">
                  <DSText
                    size="body-default-demi"
                    style={{
                      textDecoration: isCompleted ? 'line-through' : 'none',
                    }}
                  >
                    {task.title}
                  </DSText>
                  <DSBadge badgeType={task.categoryType} label={task.category} />
                </DSHStack>
                <DSText size="body-secondary" color="text-secondary">
                  {task.description}
                </DSText>
              </DSStack>
            </div>
          )
        })}
      </DSStack>
    </DSStack>
  )
}
