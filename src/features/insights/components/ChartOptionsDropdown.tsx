import {Icon} from '@/components/ui/icon'
import {
  faChartColumn,
  faChartLine,
  faChevronDown,
} from '@fortawesome/free-solid-svg-icons'
import React, {useEffect, useRef, useState} from 'react'
import {useAppStore} from '../store'

interface ToggleSwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

function ToggleSwitch({checked, onChange}: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        position: 'relative',
        width: '36px',
        height: '20px',
        borderRadius: '9999px',
        transition: 'background-color 0.2s',
        backgroundColor: checked ? '#5266eb' : '#d9d9e0',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '2px',
          left: '2px',
          width: '16px',
          height: '16px',
          backgroundColor: 'white',
          borderRadius: '9999px',
          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
          transition: 'transform 0.2s',
          transform: checked ? 'translateX(16px)' : 'translateX(0)',
        }}
      />
    </button>
  )
}

interface ChartOptionsDropdownProps {
  className?: string
}

const ChartOptionsDropdown: React.FC<ChartOptionsDropdownProps> = ({
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const chartOptions = useAppStore(s => s.chartOptions)
  const setChartOptions = useAppStore(s => s.setChartOptions)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#fbfcfd',
          border: '1px solid rgba(112, 115, 147, 0.16)',
          borderRadius: '8px',
          padding: '4px',
          transition: 'background-color 0.15s',
          cursor: 'pointer',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.05)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = '#fbfcfd'
        }}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Chart options"
      >
        <Icon
          icon={faChartColumn}
          size="small"
          style={{color: 'var(--ds-icon-secondary)'}}
        />
        <Icon
          icon={faChevronDown}
          size="small"
          style={{
            color: 'var(--ds-icon-secondary)',
            transition: 'transform 0.15s',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: '35px',
            width: '253px',
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '4px',
            zIndex: 50,
            boxShadow:
              '0px 14px 20px 0px rgba(4, 4, 52, 0.02), 0px 8px 12px 0px rgba(14, 14, 45, 0.08), 0px 0px 1px 0px rgba(175, 178, 206, 0.9), 0px 1px 4px 0px rgba(183, 187, 219, 0.14)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingLeft: '8px',
              paddingRight: '12px',
              paddingTop: '8px',
              paddingBottom: '8px',
              borderRadius: '4px',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.06)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <Icon
                icon={faChartLine}
                size="small"
                style={{color: 'var(--ds-icon-default)'}}
              />
              <span
                style={{
                  fontSize: '15px',
                  color: '#363644',
                  lineHeight: '24px',
                  fontFamily: 'var(--ds-font-family-text)',
                  whiteSpace: 'nowrap',
                }}
              >
                Show cashflow line
              </span>
            </div>
            <ToggleSwitch
              checked={chartOptions.showCashflowLine}
              onChange={checked => setChartOptions({showCashflowLine: checked})}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingLeft: '8px',
              paddingRight: '12px',
              paddingTop: '8px',
              paddingBottom: '8px',
              borderRadius: '4px',
              transition: 'background-color 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.06)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <Icon
                icon={faChartColumn}
                size="small"
                style={{color: 'var(--ds-icon-default)'}}
              />
              <span
                style={{
                  fontSize: '15px',
                  color: '#363644',
                  lineHeight: '24px',
                  fontFamily: 'var(--ds-font-family-text)',
                  whiteSpace: 'nowrap',
                }}
              >
                Show bars
              </span>
            </div>
            <ToggleSwitch
              checked={chartOptions.showBars}
              onChange={checked => setChartOptions({showBars: checked})}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default ChartOptionsDropdown
