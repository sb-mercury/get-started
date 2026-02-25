import DSButton from '@/design-system/DSButton/DSButton'
import {faArrowUp, faMicrophone, faPlus} from '@fortawesome/pro-solid-svg-icons'
import {useRef, useState} from 'react'

export function Command() {
  const [inputValue, setInputValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleComposerClick = () => {
    textareaRef.current?.focus()
  }

  return (
    <div className="command-page">
      {/* Main content area with gradient background */}
      <div className="command-content">
        {/* Dot grid background with fade overlays */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            zIndex: 0,
            pointerEvents: 'none',
          }}
        >
          {/* Dot grid pattern */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle, var(--ds-neutral-base-300) 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
              opacity: 0.5,
            }}
          />
          {/* Bottom fade overlay */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: 80,
              background:
                'linear-gradient(to top, var(--ds-background-default) 0%, transparent 100%)',
            }}
          />
          {/* Top fade overlay */}
          <div
            className="absolute top-0 left-0 right-0"
            style={{
              height: 120,
              background:
                'linear-gradient(to bottom, var(--ds-background-default) 0%, transparent 100%)',
            }}
          />
        </div>

        {/* Centered Composer */}
        <div className="command-composer-wrapper">
          <div
            className={`command-composer ${isFocused ? 'focused' : ''}`}
            onClick={handleComposerClick}
          >
            {/* Text input area */}
            <div className="command-composer-input">
              <textarea
                ref={textareaRef}
                className="command-composer-textarea text-body"
                placeholder="What would you like to do today?"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                rows={1}
              />
            </div>

            {/* Actions row */}
            <div className="command-composer-actions">
              {/* Left side - attachment and microphone icons */}
              <div className="flex items-center gap-1">
                <DSButton
                  variant={{
                    style: 'tertiary',
                    size: 'large',
                    icon: {icon: faPlus, side: 'center'},
                  }}
                  aria-label="Attach"
                >
                  Attach
                </DSButton>
                <DSButton
                  variant={{
                    style: 'tertiary',
                    size: 'large',
                    icon: {icon: faMicrophone, side: 'center'},
                  }}
                  aria-label="Microphone"
                >
                  Microphone
                </DSButton>
              </div>

              {/* Right side - send button */}
              <DSButton
                variant={{
                  style: 'primary',
                  size: 'small',
                  icon: {icon: faArrowUp, side: 'center'},
                }}
                disabled={!inputValue.trim()}
                aria-label="Send"
              >
                Send
              </DSButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
