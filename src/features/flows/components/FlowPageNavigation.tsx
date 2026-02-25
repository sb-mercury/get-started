import DSButton from '@/design-system/DSButton/DSButton'
import DSButtonGroup from '@/design-system/DSButtonGroup/DSButtonGroup'
import {faChevronLeft, faChevronRight} from '@fortawesome/pro-solid-svg-icons'

interface FlowPageNavigationProps {
  onBack: () => void
  onContinue: () => void
  hideBack?: boolean
  continueText?: string
  continueDisabled?: boolean
  continueIcon?: boolean
  sticky?: boolean
}

export function FlowPageNavigation({
  onBack,
  onContinue,
  hideBack = false,
  continueText = 'Next',
  continueDisabled = false,
  continueIcon = true,
  sticky = true,
}: FlowPageNavigationProps) {
  return (
    <div className={`flow-page-navigation ${sticky ? 'sticky' : ''}`}>
      <div className="flow-page-navigation-inner">
        <DSButtonGroup>
          {!hideBack && (
            <DSButton
              variant={{
                style: 'secondary',
                size: 'large',
                icon: {icon: faChevronLeft, side: 'left'},
              }}
              type="button"
              onClick={onBack}
            >
              Back
            </DSButton>
          )}
          <DSButton
            variant={{
              style: 'primary',
              size: 'large',
              ...(continueIcon ? {icon: {icon: faChevronRight, side: 'right'}} : {}),
            }}
            type="button"
            onClick={onContinue}
            disabled={continueDisabled}
          >
            {continueText}
          </DSButton>
        </DSButtonGroup>
      </div>
    </div>
  )
}
