import { Icon } from '@/components/ui/icon';
import { DSButton } from '@/components/ui/ds-button';
import { faPaperPlane, faArrowUpFromLine, faCircleInfo } from '@/icons';

interface StatCard {
  value: string;
  valueColor?: string;
  label: string;
  sublabel: string;
  showInfoIcon?: boolean;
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
    valueColor: 'var(--color-error)',
    label: 'Overdue',
    sublabel: '$5,807.99',
  },
  {
    value: '0',
    label: 'Due in next 7 days',
    sublabel: '$0.00',
  },
];

export function Payments() {
  return (
    <div className="ds-page-stack">
      <div className="flex items-center justify-between">
        <h1 className="text-title-main">Payments</h1>
        <div className="flex items-center gap-3">
          <DSButton
            variant="tertiary"
            size="small"
            leadingIcon={<Icon icon={faPaperPlane} size="small" />}
          >
            Send money
          </DSButton>
          <DSButton
            variant="secondary"
            size="small"
            leadingIcon={<Icon icon={faArrowUpFromLine} size="small" />}
          >
            Upload bill
          </DSButton>
        </div>
      </div>

      <div className="flex gap-4" style={{ marginTop: 24 }}>
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-2 flex-1 rounded-lg"
            style={{
              padding: '20px 24px',
              border: '1px solid var(--color-border-default)',
              backgroundColor: 'var(--ds-bg-default)',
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
                  style={{ color: 'var(--ds-text-default)' }}
                >
                  {stat.label}
                </span>
                {stat.showInfoIcon && (
                  <Icon
                    icon={faCircleInfo}
                    size="small"
                    style={{ color: 'var(--ds-icon-tertiary)' }}
                  />
                )}
              </div>
              <span
                className="text-body"
                style={{ color: 'var(--ds-text-secondary)' }}
              >
                {stat.sublabel}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
