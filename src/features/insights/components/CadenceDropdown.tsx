import React, {useEffect, useMemo, useRef, useState} from 'react'
import type {Cadence} from '../types'

interface CadenceDropdownProps {
  value: Cadence
  onChange: (value: Cadence) => void
  className?: string
  selectionStart?: Date
  selectionEnd?: Date
}

const CadenceDropdown: React.FC<CadenceDropdownProps> = ({
  value,
  onChange,
  className = '',
  selectionStart,
  selectionEnd,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const timeRangeInfo = useMemo(() => {
    if (!selectionStart || !selectionEnd) {
      return {daysDiff: 0, monthsDiff: 0, yearsDiff: 0}
    }

    const daysDiff = Math.ceil(
      (selectionEnd.getTime() - selectionStart.getTime()) / (1000 * 60 * 60 * 24),
    )
    const monthsDiff =
      (selectionEnd.getFullYear() - selectionStart.getFullYear()) * 12 +
      (selectionEnd.getMonth() - selectionStart.getMonth()) +
      (selectionEnd.getDate() >= selectionStart.getDate() ? 0 : -1)
    const yearsDiff =
      selectionEnd.getFullYear() -
      selectionStart.getFullYear() +
      (selectionEnd.getMonth() > selectionStart.getMonth() ||
      (selectionEnd.getMonth() === selectionStart.getMonth() &&
        selectionEnd.getDate() >= selectionStart.getDate())
        ? 0
        : -1)

    return {daysDiff, monthsDiff, yearsDiff}
  }, [selectionStart, selectionEnd])

  const options = useMemo(() => {
    const availableOptions: {value: Cadence; label: string}[] = []

    if (timeRangeInfo.daysDiff <= 60) {
      availableOptions.push({value: 'days', label: 'Days'})
    }

    if (timeRangeInfo.monthsDiff >= 1 && timeRangeInfo.monthsDiff < 24) {
      availableOptions.push({value: 'monthly', label: 'Monthly'})
    }

    if (timeRangeInfo.monthsDiff >= 3) {
      availableOptions.push({value: 'quarterly', label: 'Quarterly'})
    }

    if (timeRangeInfo.yearsDiff >= 1 || timeRangeInfo.monthsDiff >= 12) {
      availableOptions.push({value: 'yearly', label: 'Yearly'})
    }

    if (availableOptions.length === 0) {
      availableOptions.push({value: 'monthly', label: 'Monthly'})
    }

    return availableOptions
  }, [timeRangeInfo])

  const selectedOption = options.find(opt => opt.value === value) || options[0]

  useEffect(() => {
    const currentValueAvailable = options.some(opt => opt.value === value)
    if (!currentValueAvailable && options.length > 0) {
      onChange(options[0].value)
    }
  }, [value, options, onChange])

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

  const handleSelect = (newValue: Cadence) => {
    onChange(newValue)
    setIsOpen(false)
  }

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '32px',
          paddingLeft: '8px',
          paddingRight: '12px',
          backgroundColor: 'white',
          border: '1px solid rgba(112, 115, 147, 0.16)',
          borderRadius: '8px',
          fontSize: '15px',
          lineHeight: '24px',
          color: '#363644',
          minWidth: '110px',
          transition: 'background-color 0.15s',
          fontFamily: 'var(--ds-font-family-text)',
          cursor: 'pointer',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.06)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = 'white'
        }}
        onFocus={e => {
          e.currentTarget.style.outline = 'none'
          e.currentTarget.style.boxShadow = '0 0 0 2px rgba(82, 102, 235, 0.5)'
        }}
        onBlur={e => {
          e.currentTarget.style.boxShadow = 'none'
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{selectedOption.label}</span>
        <svg
          style={{
            marginLeft: '8px',
            height: '16px',
            width: '16px',
            transition: 'transform 0.15s',
            color: '#70707d',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            zIndex: 50,
            marginTop: '4px',
            width: '100%',
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '4px',
            boxShadow:
              '0px 14px 20px 0px rgba(4, 4, 52, 0.02), 0px 8px 12px 0px rgba(14, 14, 45, 0.08), 0px 0px 1px 0px rgba(175, 178, 206, 0.9), 0px 1px 4px 0px rgba(183, 187, 219, 0.14)',
          }}
        >
          {options.map(option => (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              style={{
                width: '100%',
                paddingLeft: '8px',
                paddingRight: '12px',
                paddingTop: '8px',
                paddingBottom: '8px',
                textAlign: 'left',
                fontSize: '15px',
                lineHeight: '24px',
                borderRadius: '4px',
                transition: 'background-color 0.15s',
                fontFamily: 'var(--ds-font-family-text)',
                backgroundColor:
                  option.value === value
                    ? 'rgba(112, 115, 147, 0.06)'
                    : 'transparent',
                color: '#363644',
                border: 'none',
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'rgba(112, 115, 147, 0.06)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor =
                  option.value === value
                    ? 'rgba(112, 115, 147, 0.06)'
                    : 'transparent'
              }}
              role="option"
              aria-selected={option.value === value}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default CadenceDropdown
