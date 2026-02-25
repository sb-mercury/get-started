import {Icon} from '@/components/ui/icon'
import {faChevronDown} from '@fortawesome/pro-solid-svg-icons'
import React, {useEffect, useRef, useState} from 'react'
import type {ComparisonMode} from '../types'

interface ComparisonDropdownProps {
  value: ComparisonMode
  onChange: (value: ComparisonMode) => void
  className?: string
  forceOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
}

const ComparisonDropdown: React.FC<ComparisonDropdownProps> = ({
  value,
  onChange,
  className = '',
  forceOpen,
  onOpenChange,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const options: {value: ComparisonMode; label: string}[] = [
    {value: 'Off', label: 'No Comparison'},
    {value: 'PreviousPeriod', label: 'Previous Period'},
    {value: 'PreviousYear', label: 'Previous Year'},
  ]

  const selectedOption = options.find(opt => opt.value === value) || options[0]

  const displayIsOpen = forceOpen !== undefined ? forceOpen : isOpen

  useEffect(() => {
    if (onOpenChange) {
      onOpenChange(displayIsOpen)
    }
  }, [displayIsOpen, onOpenChange])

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

  const handleSelect = (newValue: ComparisonMode) => {
    onChange(newValue)
    setIsOpen(false)
  }

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!displayIsOpen)}
        className="text-body rounded-md"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '32px',
          paddingLeft: '8px',
          paddingRight: '12px',
          backgroundColor: 'white',
          border: '1px solid rgba(112, 115, 147, 0.16)',
          color: 'var(--ds-neutral-base-700)',
          minWidth: '160px',
          transition: 'background-color 0.15s',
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
        aria-expanded={displayIsOpen}
      >
        <span>{selectedOption.label}</span>
        <Icon
          icon={faChevronDown}
          style={{
            marginLeft: '8px',
            transition: 'transform 0.15s',
            color: 'var(--ds-neutral-base-500)',
            transform: displayIsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      {displayIsOpen && (
        <div
          className="rounded-md"
          style={{
            position: 'absolute',
            zIndex: 50,
            marginTop: '4px',
            width: '100%',
            backgroundColor: 'white',
            padding: '4px',
            boxShadow:
              '0px 14px 20px 0px rgba(4, 4, 52, 0.02), 0px 8px 12px 0px rgba(14, 14, 45, 0.08), 0px 0px 1px 0px rgba(175, 178, 206, 0.9), 0px 1px 4px 0px rgba(183, 187, 219, 0.14)',
          }}
        >
          {options.map(option => (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              className="text-body rounded-sm"
              style={{
                width: '100%',
                paddingLeft: '8px',
                paddingRight: '12px',
                paddingTop: '8px',
                paddingBottom: '8px',
                textAlign: 'left',
                transition: 'background-color 0.15s',
                backgroundColor:
                  option.value === value
                    ? 'rgba(112, 115, 147, 0.06)'
                    : 'transparent',
                color: 'var(--ds-neutral-base-700)',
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

export default ComparisonDropdown
