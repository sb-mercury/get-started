import React from 'react'

export type SegmentedControlOption<T extends string = string> =
  | T
  | {value: T; label: string}

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentedControlOption<T>[]
  value: T
  onChange: (value: T) => void
  className?: string
  size?: 'sm' | 'md'
  disabled?: boolean
  'aria-label'?: string
}

function getOptionDetails<T extends string>(
  option: SegmentedControlOption<T>,
): {value: T; label: string} {
  if (typeof option === 'string') {
    return {value: option, label: option}
  }
  return option
}

function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  className = '',
  size = 'md',
  disabled = false,
  'aria-label': ariaLabel = 'Selection',
}: SegmentedControlProps<T>) {
  const dividerHeight = size === 'sm' ? '10px' : '12px'

  return (
    <div
      className={`inline-flex rounded-md ${className}`}
      style={{
        border: '1px solid rgba(112, 115, 147, 0.16)',
        backgroundColor: 'var(--ds-neutral-base-050)',
        opacity: disabled ? 0.5 : 1,
        pointerEvents: disabled ? 'none' : 'auto',
      }}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled}
    >
      {options.map((option, index) => {
        const {value: optionValue, label} = getOptionDetails(option)
        const isActive = value === optionValue
        const prevOption = index > 0 ? getOptionDetails(options[index - 1]) : null
        const isPrevActive = prevOption ? value === prevOption.value : false
        const showDivider = index > 0 && !isActive && !isPrevActive

        return (
          <React.Fragment key={optionValue}>
            {showDivider && (
              <div
                style={{
                  width: '1px',
                  height: dividerHeight,
                  backgroundColor: 'rgba(112, 115, 147, 0.2)',
                  alignSelf: 'center',
                }}
                aria-hidden="true"
              />
            )}
            <button
              type="button"
              role="radio"
              aria-checked={isActive}
              disabled={disabled}
              onClick={() => !disabled && onChange(optionValue)}
              className={size === 'sm' ? 'text-label' : 'text-body'}
              style={{
                padding: size === 'sm' ? '4px 10px' : '4px 12px',
                borderRadius: 'var(--ds-border-radius-medium)',
                transition: 'all 0.15s',
                cursor: disabled ? 'not-allowed' : 'pointer',
                ...(isActive
                  ? {
                      backgroundColor: 'white',
                      boxShadow: disabled ? 'none' : '0 1px 2px rgba(0, 0, 0, 0.05)',
                      fontWeight: 480,
                      color: disabled
                        ? 'var(--ds-text-disabled)'
                        : 'var(--ds-text-emphasized)',
                      border: '1px solid rgba(112, 115, 147, 0.22)',
                      margin: '-1px',
                      zIndex: 10,
                      position: 'relative' as const,
                    }
                  : {
                      backgroundColor: 'transparent',
                      border: 'none',
                      color: disabled
                        ? 'var(--ds-neutral-base-300)'
                        : 'var(--ds-text-tertiary)',
                    }),
              }}
              onMouseEnter={e => {
                if (!isActive && !disabled) {
                  e.currentTarget.style.color = 'var(--ds-text-default)'
                }
              }}
              onMouseLeave={e => {
                if (!isActive && !disabled) {
                  e.currentTarget.style.color = 'var(--ds-text-tertiary)'
                }
              }}
            >
              {label}
            </button>
          </React.Fragment>
        )
      })}
    </div>
  )
}

export type Scale = 'month' | 'quarter' | 'year'
export type TimePeriod = 'mtd' | 'qtd' | 'ytd'

export default SegmentedControl
