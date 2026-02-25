import {Icon} from '@/components/ui/icon'
import DSAvatar from '@/design-system/DSAvatar/DSAvatar'
import DSBanner from '@/design-system/DSBanner/DSBanner'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCombobox from '@/design-system/DSCombobox/DSCombobox'
import DSText from '@/design-system/DSText/DSText'
import {FlowPageNavigation, FlowPageWrapper} from '@/features/flows/components'
import type {FlowStepProps} from '@/features/flows/types'
import {
  faBolt,
  faBuildingColumns,
  faEllipsis,
  faLocationDot,
} from '@fortawesome/pro-solid-svg-icons'
import {useState} from 'react'

const PAYMENT_METHODS = [
  {value: 'ach', label: 'ACH', detail: '0-1 business days'},
  {
    value: 'wire',
    label: 'Wire',
    detail: '0-1 business days',
  },
  {
    value: 'intl-wire',
    label: 'International Wire',
    detail: '1-5 business days · No fee for USD',
  },
  {
    value: 'check',
    label: 'Check',
    detail: '7-10 business days · No fee',
  },
]

const CURRENCIES = [
  {value: 'USD', label: '\u{1F1FA}\u{1F1F8}  USD — United States Dollar'},
  {value: 'ARS', label: '\u{1F1E6}\u{1F1F7}  ARS — Argentine Peso'},
  {value: 'AUD', label: '\u{1F1E6}\u{1F1FA}  AUD — Australian Dollar'},
  {value: 'BMD', label: '\u{1F1E7}\u{1F1F2}  BMD — Bermudian Dollar'},
  {value: 'BWP', label: '\u{1F1E7}\u{1F1FC}  BWP — Botswana Pula'},
  {value: 'BRL', label: '\u{1F1E7}\u{1F1F7}  BRL — Brazilian Real'},
  {value: 'GBP', label: '\u{1F1EC}\u{1F1E7}  GBP — British Pound Sterling'},
  {value: 'CAD', label: '\u{1F1E8}\u{1F1E6}  CAD — Canadian Dollar'},
  {value: 'CNY', label: '\u{1F1E8}\u{1F1F3}  CNY — Chinese Yuan'},
  {value: 'EUR', label: '\u{1F1EA}\u{1F1FA}  EUR — Euro'},
  {value: 'INR', label: '\u{1F1EE}\u{1F1F3}  INR — Indian Rupee'},
  {value: 'JPY', label: '\u{1F1EF}\u{1F1F5}  JPY — Japanese Yen'},
  {value: 'MXN', label: '\u{1F1F2}\u{1F1FD}  MXN — Mexican Peso'},
  {value: 'NGN', label: '\u{1F1F3}\u{1F1EC}  NGN — Nigerian Naira'},
  {value: 'SGD', label: '\u{1F1F8}\u{1F1EC}  SGD — Singapore Dollar'},
  {value: 'ZAR', label: '\u{1F1FF}\u{1F1E6}  ZAR — South African Rand'},
  {value: 'CHF', label: '\u{1F1E8}\u{1F1ED}  CHF — Swiss Franc'},
]

export function MethodSelection({payload, onBack, onNext}: FlowStepProps) {
  const recipientName =
    typeof payload.recipientName === 'string' ? payload.recipientName : 'Recipient'

  const [method, setMethod] = useState(
    typeof payload.paymentMethod === 'string' ? payload.paymentMethod : '',
  )
  const [currency, setCurrency] = useState(
    typeof payload.currency === 'string' ? payload.currency : '',
  )

  const showBankDetails =
    method === 'ach' || method === 'wire' || (method === 'intl-wire' && currency)

  return (
    <FlowPageWrapper title="Recipient">
      <div className="flow-form-stack">
        {/* RecipientMatchCard */}
        <div className="flow-rmc">
          {/* White inner card with recipient info */}
          <div className="flow-rmc-inner">
            <div className="flow-rmc-row">
              <div className="flow-rmc-identity">
                <DSAvatar size="large" name={recipientName} />
                <div className="flow-rmc-info">
                  <div className="flow-rmc-name-row">
                    <DSText size="body-default">{recipientName}</DSText>
                  </div>
                  <div className="flow-rmc-subtitle-row">
                    <DSText size="label" color="text-secondary">
                      Vendor
                    </DSText>
                    <span className="flow-rmc-dot" />
                    <DSText size="label" color="text-secondary">
                      contact@example.com
                    </DSText>
                  </div>
                  <DSText size="label" color="text-tertiary">
                    Last paid on Jan 7, 2024
                  </DSText>
                </div>
              </div>
              <DSButton
                variant={{
                  style: 'tertiary',
                  size: 'small',
                  icon: {icon: faEllipsis, side: 'center'},
                }}
                aria-label="More options"
              >
                More
              </DSButton>
            </div>
          </div>

          {/* Address row below white card */}
          <div className="flow-rmc-address">
            <div className="flow-rmc-address-icon">
              <Icon
                icon={faLocationDot}
                size="small"
                style={{
                  color: 'var(--ds-icon-secondary)',
                }}
              />
            </div>
            <div className="flow-rmc-address-info">
              <DSText size="tiny" color="text-tertiary">
                Recipient address
              </DSText>
              <DSText size="label">8108 Tomlinson Avenue</DSText>
              <DSText size="label">Brooklyn, New York</DSText>
            </div>
          </div>
        </div>

        <DSCombobox
          label="Payment method"
          value={method}
          placeholder="Select a method"
          options={PAYMENT_METHODS.map(m => ({
            value: m.value,
            label: m.label,
          }))}
          onChange={(value: string) => {
            setMethod(value)
            if (value !== 'intl-wire') {
              setCurrency('')
            }
          }}
          helpText={PAYMENT_METHODS.find(m => m.value === method)?.detail}
        />

        {method === 'intl-wire' && (
          <DSCombobox
            label="Currency"
            value={currency}
            placeholder="Search currencies..."
            options={CURRENCIES}
            onChange={(value: string) => setCurrency(value)}
          />
        )}

        {showBankDetails ? (
          <div className="flow-bank-details">
            <DSText size="label" color="text-secondary">
              Recipient bank details
            </DSText>
            <div className="flow-bank-details-card">
              <div className="flow-bank-details-icon">
                <Icon
                  icon={faBuildingColumns}
                  style={{color: 'var(--ds-icon-secondary)'}}
                />
              </div>
              <div className="flow-bank-details-info">
                <DSText size="body-default-demi">COLUMN NA MERCURY</DSText>
                <DSText size="label" color="text-secondary">
                  Account ••7722 · Routing ••5433
                </DSText>
              </div>
              <button type="button" className="flow-bank-details-edit text-body">
                Edit
              </button>
            </div>
          </div>
        ) : method === 'check' ? (
          <div className="flow-check-address">
            <DSText size="label" color="text-secondary">
              Check mailing address
            </DSText>
            <div className="flow-check-address-card">
              <div className="flow-check-address-info">
                <DSText size="body-default">1 Letterman Drive, Suite A4-700</DSText>
                <DSText size="body-default">San Francisco, CA 94129</DSText>
                <DSText size="body-default">United States</DSText>
              </div>
              <button type="button" className="flow-check-address-edit text-body">
                Edit
              </button>
            </div>
          </div>
        ) : (
          <DSBanner
            type="important"
            icon={faBolt}
            text="Want your money to arrive even faster? Send it as a real-time payment (RTP) for just $1 — your funds will land in seconds."
          />
        )}
      </div>

      <FlowPageNavigation
        onBack={onBack}
        onContinue={() => onNext({paymentMethod: method, currency})}
        continueText="Next"
        continueDisabled={!method || (method === 'intl-wire' && !currency)}
      />
    </FlowPageWrapper>
  )
}
