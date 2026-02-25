import {Icon} from '@/components/ui/icon'
import {faCalendar} from '@fortawesome/pro-regular-svg-icons'
import {faCheck, faChevronDown} from '@fortawesome/pro-solid-svg-icons'
import React, {useEffect, useRef, useState} from 'react'
import type {TimePeriod} from '../types'

interface PeriodDropdownProps {
  value: TimePeriod
  onChange: (value: TimePeriod) => void
  className?: string
  referenceDate?: Date
  customDateRange?: string
}

const PeriodDropdown: React.FC<PeriodDropdownProps> = ({
  value,
  onChange,
  className = '',
  referenceDate = new Date(),
  customDateRange,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const startOfMonth = (d: Date): Date => {
    const n = new Date(d)
    n.setDate(1)
    n.setHours(0, 0, 0, 0)
    return n
  }

  const startOfQuarter = (d: Date): Date => {
    const n = startOfMonth(d)
    const qStartMonth = Math.floor(n.getMonth() / 3) * 3
    n.setMonth(qStartMonth, 1)
    return n
  }

  const startOfYear = (d: Date): Date => {
    const n = new Date(d)
    n.setMonth(0, 1)
    n.setHours(0, 0, 0, 0)
    return n
  }

  const daysAgo = (d: Date, days: number): Date => {
    const n = new Date(d)
    n.setDate(n.getDate() - days)
    n.setHours(0, 0, 0, 0)
    return n
  }

  const monthsAgo = (d: Date, months: number): Date => {
    const n = new Date(d)
    n.setMonth(n.getMonth() - months)
    n.setHours(0, 0, 0, 0)
    return n
  }

  const getLastMonthRange = (d: Date): {start: Date; end: Date} => {
    const end = new Date(d)
    end.setDate(0)
    end.setHours(23, 59, 59, 999)
    const start = new Date(end)
    start.setDate(1)
    start.setHours(0, 0, 0, 0)
    return {start, end}
  }

  const getLastQuarterRange = (d: Date): {start: Date; end: Date} => {
    const currentQuarter = Math.floor(d.getMonth() / 3)
    const lastQuarter = currentQuarter === 0 ? 3 : currentQuarter - 1
    const lastQuarterYear =
      currentQuarter === 0 ? d.getFullYear() - 1 : d.getFullYear()

    const start = new Date(lastQuarterYear, lastQuarter * 3, 1)
    const end = new Date(lastQuarterYear, lastQuarter * 3 + 3, 0, 23, 59, 59, 999)
    return {start, end}
  }

  const formatDate = (d: Date): string => {
    return d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'})
  }

  const getDateRange = (period: TimePeriod): string => {
    const today = new Date(referenceDate)
    today.setHours(23, 59, 59, 999)

    let startDate: Date
    let endDate: Date = today

    switch (period) {
      case 'mtd':
        startDate = startOfMonth(today)
        break
      case 'qtd':
        startDate = startOfQuarter(today)
        break
      case 'ytd':
        startDate = startOfYear(today)
        break
      case 'lastMonth': {
        const range = getLastMonthRange(today)
        startDate = range.start
        endDate = range.end
        break
      }
      case 'lastQuarter': {
        const range = getLastQuarterRange(today)
        startDate = range.start
        endDate = range.end
        break
      }
      case 'last30d':
        startDate = daysAgo(today, 30)
        break
      case 'last3m':
        startDate = monthsAgo(today, 3)
        break
      case 'last6m':
        startDate = monthsAgo(today, 6)
        break
      case 'last12m':
        startDate = monthsAgo(today, 12)
        break
      default:
        startDate = startOfYear(today)
    }

    return `${formatDate(startDate)} - ${formatDate(endDate)}`
  }

  const options: {value: TimePeriod; label: string; dateRange: string}[] = [
    {value: 'mtd', label: 'Month to Date', dateRange: getDateRange('mtd')},
    {value: 'qtd', label: 'Quarter to Date', dateRange: getDateRange('qtd')},
    {value: 'ytd', label: 'Year to Date', dateRange: getDateRange('ytd')},
    {value: 'lastMonth', label: 'Last Month', dateRange: getDateRange('lastMonth')},
    {
      value: 'lastQuarter',
      label: 'Last Quarter',
      dateRange: getDateRange('lastQuarter'),
    },
    {value: 'last30d', label: 'Last 30 days', dateRange: getDateRange('last30d')},
    {value: 'last3m', label: 'Last 3 Months', dateRange: getDateRange('last3m')},
    {value: 'last6m', label: 'Last 6 Months', dateRange: getDateRange('last6m')},
    {value: 'last12m', label: 'Last 12 Months', dateRange: getDateRange('last12m')},
    {value: 'custom', label: 'Custom', dateRange: ''},
  ]

  const _selectedOption = options.find(opt => opt.value === value) || options[2]
  void _selectedOption // Reserved for future use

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

  const handleSelect = (newValue: TimePeriod) => {
    onChange(newValue)
    setIsOpen(false)
  }

  const getButtonDisplayText = (): string => {
    if (value === 'custom' && customDateRange) {
      return customDateRange
    }
    return getDateRange(value)
  }

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-body rounded-md"
        style={{
          height: '32px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 4px',
          transition: 'all 0.15s',
          backgroundColor: isOpen
            ? 'rgba(156, 180, 232, 0.28)'
            : 'rgba(156, 180, 232, 0.12)',
          border: '1px solid var(--ds-purple-magic-600)',
          boxShadow: isOpen
            ? '0px 0px 0px 1px white, 0px 0px 0px 3px var(--ds-purple-magic-400)'
            : 'none',
        }}
        onMouseEnter={e => {
          if (!isOpen) {
            e.currentTarget.style.backgroundColor = 'rgba(156, 180, 232, 0.28)'
          }
        }}
        onMouseLeave={e => {
          if (!isOpen) {
            e.currentTarget.style.backgroundColor = 'rgba(156, 180, 232, 0.12)'
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center">
          <Icon icon={faCalendar} style={{color: 'var(--ds-neutral-base-700)'}} />
          <span style={{color: 'var(--ds-neutral-base-700)', whiteSpace: 'nowrap'}}>
            {getButtonDisplayText()}
          </span>
        </div>
        <Icon
          icon={faChevronDown}
          style={{
            color: 'var(--ds-neutral-base-700)',
            transition: 'transform 0.15s',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      {isOpen && (
        <div
          className="rounded-md"
          style={{
            position: 'absolute',
            right: 0,
            zIndex: 50,
            marginTop: '4px',
            width: '273px',
            backgroundColor: 'white',
            padding: '4px',
            overflow: 'hidden',
            boxShadow:
              '0px 14px 20px 0px rgba(4, 4, 52, 0.02), 0px 8px 12px 0px rgba(14, 14, 45, 0.08), 0px 0px 1px 0px rgba(175, 178, 206, 0.9), 0px 1px 4px 0px rgba(183, 187, 219, 0.14)',
          }}
        >
          {options.map(option => {
            const isSelected = option.value === value
            return (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className="text-body rounded-sm"
                style={{
                  width: '100%',
                  padding: '8px',
                  textAlign: 'left',
                  transition: 'background-color 0.15s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.06)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
                role="option"
                aria-selected={isSelected}
              >
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {isSelected && (
                    <Icon
                      icon={faCheck}
                      style={{color: 'var(--ds-purple-magic-600)'}}
                    />
                  )}
                </div>
                <div
                  style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minWidth: 0,
                  }}
                >
                  <span
                    className="text-body"
                    style={{
                      color: isSelected
                        ? 'var(--ds-neutral-base-900)'
                        : 'var(--ds-neutral-base-700)',
                    }}
                  >
                    {option.label}
                  </span>
                  {option.dateRange && (
                    <span
                      className="text-label"
                      style={{
                        color: 'var(--ds-neutral-base-600)',
                        letterSpacing: '0.1px',
                        marginLeft: '8px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {option.dateRange}
                    </span>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default PeriodDropdown
