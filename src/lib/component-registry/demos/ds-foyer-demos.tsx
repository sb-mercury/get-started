/**
 * DSFoyer component demos
 */
import DSButton from '@/design-system/DSButton/DSButton'
import DSFoyerBackground from '@/design-system/DSFoyer/DSFoyerBackground/DSFoyerBackground'
import DSFoyerCard from '@/design-system/DSFoyer/DSFoyerCard/DSFoyerCard'
import DSFoyerCardButtonContainer from '@/design-system/DSFoyer/DSFoyerCardButtonContainer/DSFoyerCardButtonContainer'
import DSText from '@/design-system/DSText/DSText'

export function DSFoyerCardDemo() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          Basic Card with heading + subheading
        </DSText>
        <DSFoyerCard
          heading="Welcome to Mercury"
          subheading="Let's get your account set up."
        >
          <DSText tag="p" size="body-default" color="text-secondary">
            This is the main content area of the foyer card. It appears below the
            heading and subheading.
          </DSText>
          <DSFoyerCardButtonContainer
            forwardButton={className => (
              <DSButton
                className={className}
                variant={{style: 'primary', size: 'large'}}
              >
                Get started
              </DSButton>
            )}
            backButton={className => (
              <DSButton
                className={className}
                variant={{style: 'secondary', size: 'large'}}
              >
                Back
              </DSButton>
            )}
          />
        </DSFoyerCard>
      </div>

      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-secondary">
          Card with no shadow, no background
        </DSText>
        <DSFoyerCard heading="Minimal Card" noBackgroundColor noShadow>
          <DSText tag="p" size="body-default" color="text-secondary">
            A stripped-down card without background or shadow.
          </DSText>
        </DSFoyerCard>
      </div>
    </div>
  )
}

export function DSFoyerBackgroundDemo() {
  return (
    <div
      style={{
        width: '100%',
        height: 500,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 'var(--ds-border-radius-large)',
      }}
    >
      <DSFoyerBackground
        navigation={{
          type: 'cta',
          text: 'Sign in',
          link: '/login',
        }}
      >
        <div className="flex flex-col items-center" style={{padding: '0 20px'}}>
          <DSFoyerCard
            heading="Create your account"
            subheading="Open a Mercury account in minutes."
          >
            <DSText tag="p" size="body-default" color="text-secondary">
              The foyer background provides the full-page background, navigation bar
              with Mercury logo, and vertically centers the card content.
            </DSText>
            <DSFoyerCardButtonContainer
              forwardButton={className => (
                <DSButton
                  className={className}
                  variant={{style: 'primary', size: 'large'}}
                >
                  Continue
                </DSButton>
              )}
            />
          </DSFoyerCard>
        </div>
      </DSFoyerBackground>
    </div>
  )
}

export function DSFoyerBackgroundWithMenuDemo() {
  return (
    <div
      style={{
        width: '100%',
        height: 500,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 'var(--ds-border-radius-large)',
      }}
    >
      <DSFoyerBackground
        navigation={{
          type: 'loggedInMenu',
          displayName: 'Acme Corp',
          menuItems: [
            {
              uniqueId: 'dashboard',
              label: 'Dashboard',
              onClick: () => {},
            },
            {
              uniqueId: 'settings',
              label: 'Settings',
              onClick: () => {},
            },
            {
              uniqueId: 'logout',
              label: 'Log Out',
              onClick: () => {},
            },
          ],
        }}
      >
        <div className="flex flex-col items-center" style={{padding: '0 20px'}}>
          <DSFoyerCard
            heading="Verify your identity"
            subheading="We need a few more details to finish setting up your account."
          >
            <DSText tag="p" size="body-default" color="text-secondary">
              With the logged-in menu, users see a dropdown in the top bar next to
              the Mercury logo.
            </DSText>
            <DSFoyerCardButtonContainer
              forwardButton={className => (
                <DSButton
                  className={className}
                  variant={{style: 'primary', size: 'large'}}
                >
                  Submit
                </DSButton>
              )}
              backButton={className => (
                <DSButton
                  className={className}
                  variant={{style: 'secondary', size: 'large'}}
                >
                  Go back
                </DSButton>
              )}
            />
          </DSFoyerCard>
        </div>
      </DSFoyerBackground>
    </div>
  )
}
