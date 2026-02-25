import {Icon} from '@/components/ui/icon'
import DSButton from '@/design-system/DSButton/DSButton'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import {useFlow} from '@/features/flows'
import {faPaperPlane} from '@fortawesome/pro-regular-svg-icons'
import {faArrowUpFromLine, faCircleInfo} from '@fortawesome/pro-solid-svg-icons'

interface StatCard {
  value: string
  valueColor?: string
  label: string
  sublabel: string
  showInfoIcon?: boolean
}

const stats: StatCard[] = [
  {
    value: '115',
    label: 'Total outstanding',
    sublabel: '$147,574.27',
    showInfoIcon: true,
  },
  {
    value: '34',
    valueColor: 'var(--ds-red-magic-600)',
    label: 'Overdue',
    sublabel: '$5,807.99',
  },
  {
    value: '0',
    label: 'Due in next 7 days',
    sublabel: '$0.00',
  },
]

export function Payments() {
  const {open} = useFlow()

  return (
    <div className="ds-page-stack">
      <DSPageHeader
        title="Payments"
        alternateControl={
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faPaperPlane, side: 'left'},
            }}
            onClick={() => open('send-money')}
          >
            Send money
          </DSButton>
        }
        mainControl={
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faArrowUpFromLine, side: 'left'},
            }}
            onClick={() => open('bill-pay-upload')}
          >
            Upload bill
          </DSButton>
        }
      />

      <div className="flex gap-4" style={{marginTop: 24}}>
        {stats.map(stat => (
          <div
            key={stat.label}
            className="flex flex-col gap-2 flex-1 rounded-lg"
            style={{
              padding: '20px 24px',
              border: '1px solid var(--ds-border-default)',
              backgroundColor: 'var(--ds-background-default)',
            }}
          >
            <span
              className="font-display"
              style={{
                fontSize: 28,
                fontWeight: 400,
                lineHeight: '36px',
                color: stat.valueColor || 'var(--ds-text-default)',
              }}
            >
              {stat.value}
            </span>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1">
                <span
                  className="text-body"
                  style={{color: 'var(--ds-text-default)'}}
                >
                  {stat.label}
                </span>
                {stat.showInfoIcon && (
                  <Icon
                    icon={faCircleInfo}
                    size="small"
                    style={{color: 'var(--ds-icon-tertiary)'}}
                  />
                )}
              </div>
              <span
                className="text-body"
                style={{color: 'var(--ds-text-secondary)'}}
              >
                {stat.sublabel}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
