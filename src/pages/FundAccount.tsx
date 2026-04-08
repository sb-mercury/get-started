import {Icon} from '@/components/ui/icon'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSFlex from '@/design-system/DSFlex/DSFlex'
import DSHStack from '@/design-system/DSHStack/DSHStack'
import DSStack from '@/design-system/DSStack/DSStack'
import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {
  faBolt,
  faBuildingColumns,
  faCheckCircle,
  faCircleDollar,
  faFileInvoiceDollar,
  faGlobe,
  faHandshakeSimple,
  faMoneyCheckDollar,
  faShieldCheck,
} from '@fortawesome/pro-regular-svg-icons'
import {
  faArrowRightArrowLeft,
  faBolt as faBoltSolid,
  faClock,
} from '@fortawesome/pro-solid-svg-icons'
import {useState} from 'react'

interface FundingOption {
  id: string
  title: string
  description: string
  icon: IconDefinition
  badge?: {label: string; type: 'highlight' | 'success' | 'warning' | 'neutral'}
}

const FUNDING_OPTIONS: FundingOption[] = [
  {
    id: 'ach',
    title: 'ACH Transfer',
    description: 'Arrives within 1–3 business days. Limits may apply.',
    icon: faBuildingColumns,
    badge: {label: 'Most common', type: 'highlight'},
  },
  {
    id: 'wire',
    title: 'Wire Transfer',
    description: 'Arrives within 1 business day. Best for large transfers.',
    icon: faArrowRightArrowLeft,
    badge: {label: 'Fastest', type: 'success'},
  },
  {
    id: 'invoice',
    title: 'Send Invoice',
    description: 'Client ready to pay? Create and send an invoice.',
    icon: faFileInvoiceDollar,
  },
  {
    id: 'check',
    title: 'Check Deposit',
    description: 'Arrives within 1–7 business days. Must be issued by US bank.',
    icon: faMoneyCheckDollar,
  },
  {
    id: 'intl-wire',
    title: 'International Wire Transfer',
    description:
      'Arrives within 1–5 business days. Best for international transfers.',
    icon: faGlobe,
  },
  {
    id: 'safe',
    title: 'SAFE',
    description: 'Fundraising? Send a SAFE to your investors.',
    icon: faHandshakeSimple,
  },
]

const RTP_VALUE_PROPS = [
  {
    icon: faBoltSolid,
    text: 'Funds available in seconds, 24/7/365',
  },
  {
    icon: faShieldCheck,
    text: 'Irrevocable payments — no chargebacks or reversals',
  },
  {
    icon: faClock,
    text: 'No cutoff times — send and receive outside banking hours',
  },
  {
    icon: faCheckCircle,
    text: 'Instant confirmation for both sender and receiver',
  },
]

export function FundAccount() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        paddingTop: 48,
        paddingBottom: 64,
      }}
    >
      <DSStack gap="space-200" style={{width: 960}}>
        {/* Page Header */}
        <DSStack gap="space-50">
          <DSText tag="h1" size="title-main">
            How do you want to fund your account?
          </DSText>
          <DSText size="body-default" color="text-secondary">
            To start using Mercury, you need to deposit funds first.
          </DSText>
        </DSStack>

        {/* Funding Option Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 16,
          }}
        >
          {FUNDING_OPTIONS.map(option => (
            <FundingCard
              key={option.id}
              option={option}
              selected={selectedOption === option.id}
              onClick={() =>
                setSelectedOption(prev => (prev === option.id ? null : option.id))
              }
            />
          ))}
        </div>

        {/* RTP Instant Deposit Section */}
        <RTPSection />
      </DSStack>
    </div>
  )
}

function FundingCard({
  option,
  selected,
  onClick,
}: {
  option: FundingOption
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: 20,
        borderRadius: 'var(--ds-border-radius-medium)',
        border: selected
          ? '2px solid var(--ds-border-primary)'
          : '1px solid var(--ds-border-default)',
        backgroundColor: 'var(--ds-background-default)',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'border-color 150ms ease, background-color 150ms ease',
        minHeight: 140,
      }}
    >
      {/* Icon + Badge Row */}
      <DSHStack gap="space-75">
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
          <Icon icon={option.icon} style={{color: 'var(--ds-icon-default)'}} />
        </div>
        {option.badge && (
          <DSBadge badgeType={option.badge.type} label={option.badge.label} />
        )}
      </DSHStack>

      {/* Title + Description */}
      <DSStack gap="space-25">
        <DSText size="body-default-demi">{option.title}</DSText>
        <DSText size="body-secondary" color="text-secondary">
          {option.description}
        </DSText>
      </DSStack>
    </button>
  )
}

function RTPSection() {
  return (
    <div
      style={{
        borderRadius: 'var(--ds-border-radius-large)',
        border: '1px solid var(--ds-purple-base-200)',
        background:
          'linear-gradient(135deg, var(--ds-purple-base-050) 0%, var(--ds-background-default) 100%)',
        overflow: 'hidden',
      }}
    >
      <div style={{padding: 28}}>
        <DSStack gap="space-150">
          {/* Header */}
          <DSHStack gap="space-75">
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 'var(--ds-border-radius-medium)',
                background:
                  'linear-gradient(135deg, var(--ds-purple-magic-500) 0%, var(--ds-purple-magic-700) 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon icon={faBolt} style={{color: 'white'}} />
            </div>
            <DSStack gap="space-25" style={{flex: 1}}>
              <DSHStack gap="space-75">
                <DSText size="title-minor">ACH Real-Time Payment (RTP)</DSText>
                <DSBadge badgeType="success" label="Instant" />
              </DSHStack>
              <DSText size="body-secondary" color="text-secondary">
                Deposit funds instantly using the RTP network — available 24/7,
                including weekends and holidays.
              </DSText>
            </DSStack>
          </DSHStack>

          {/* Value Props Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 12,
            }}
          >
            {RTP_VALUE_PROPS.map(prop => (
              <DSFlex key={prop.text} gap="space-75" alignItems="flex-start">
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 'var(--ds-border-radius-round)',
                    backgroundColor: 'var(--ds-purple-base-100)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon
                    icon={prop.icon}
                    size="small"
                    style={{color: 'var(--ds-purple-magic-600)'}}
                  />
                </div>
                <DSText
                  size="body-secondary"
                  color="text-secondary"
                  style={{paddingTop: 4}}
                >
                  {prop.text}
                </DSText>
              </DSFlex>
            ))}
          </div>

          {/* CTA */}
          <DSHStack gap="space-75">
            <button
              type="button"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 20px',
                borderRadius: 'var(--ds-border-radius-medium)',
                background:
                  'linear-gradient(135deg, var(--ds-purple-magic-500) 0%, var(--ds-purple-magic-700) 100%)',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--ds-font-family-text)',
                fontSize: 15,
                fontWeight: 480,
                transition: 'opacity 150ms ease',
              }}
            >
              <Icon icon={faCircleDollar} style={{color: 'white'}} />
              Deposit with RTP
            </button>
            <DSText size="body-secondary" color="text-tertiary">
              Up to $1,000,000 per transfer · No fees
            </DSText>
          </DSHStack>
        </DSStack>
      </div>
    </div>
  )
}
