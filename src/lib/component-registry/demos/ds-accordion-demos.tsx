import DSAccordion from '@/design-system/DSAccordion/DSAccordion'
import DSAccordionItem from '@/design-system/DSAccordion/Subcomponents/DSAccordionItem/DSAccordionItem'
import DSAccordionItemBody from '@/design-system/DSAccordion/Subcomponents/DSAccordionItemBody/DSAccordionItemBody'
import DSAccordionItemCustomHeader from '@/design-system/DSAccordion/Subcomponents/DSAccordionItemCustomHeader/DSAccordionItemCustomHeader'
import DSAccordionItemDefaultHeader from '@/design-system/DSAccordion/Subcomponents/DSAccordionItemDefaultHeader/DSAccordionItemDefaultHeader'
import DSText from '@/design-system/DSText/DSText'
import {faBell, faGear, faUser} from '@fortawesome/pro-regular-svg-icons'

export const DSAccordionDefaultDemo = () => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 32}}>
    <div>
      <DSText size="body-default-demi" tag="p">
        Numbered (default)
      </DSText>
      <div style={{marginTop: 8, maxWidth: 500}}>
        <DSAccordion initiallyOpenItemKey="step1">
          <DSAccordionItem itemKey="step1">
            <DSAccordionItemDefaultHeader
              title="Personal information"
              variant={{style: 'numbered', number: 1}}
            />
            <DSAccordionItemBody>
              <DSText size="body-default">
                Enter your name, email, and phone number.
              </DSText>
            </DSAccordionItemBody>
          </DSAccordionItem>
          <DSAccordionItem itemKey="step2">
            <DSAccordionItemDefaultHeader
              title="Account settings"
              variant={{style: 'numbered', number: 2}}
            />
            <DSAccordionItemBody>
              <DSText size="body-default">
                Configure your preferences and notifications.
              </DSText>
            </DSAccordionItemBody>
          </DSAccordionItem>
          <DSAccordionItem itemKey="step3">
            <DSAccordionItemDefaultHeader
              title="Review & confirm"
              variant={{style: 'numbered', number: 3}}
              complete
            />
            <DSAccordionItemBody>
              <DSText size="body-default">
                Review your details before submitting.
              </DSText>
            </DSAccordionItemBody>
          </DSAccordionItem>
        </DSAccordion>
      </div>
    </div>

    <div>
      <DSText size="body-default-demi" tag="p">
        With icons
      </DSText>
      <div style={{marginTop: 8, maxWidth: 500}}>
        <DSAccordion>
          <DSAccordionItem itemKey="profile">
            <DSAccordionItemDefaultHeader
              title="Profile"
              variant={{style: 'icon', icon: faUser}}
            />
            <DSAccordionItemBody>
              <DSText size="body-default">Profile settings content.</DSText>
            </DSAccordionItemBody>
          </DSAccordionItem>
          <DSAccordionItem itemKey="notifications">
            <DSAccordionItemDefaultHeader
              title="Notifications"
              variant={{style: 'icon', icon: faBell}}
            />
            <DSAccordionItemBody>
              <DSText size="body-default">Notification preferences content.</DSText>
            </DSAccordionItemBody>
          </DSAccordionItem>
          <DSAccordionItem itemKey="settings">
            <DSAccordionItemDefaultHeader
              title="Settings"
              variant={{style: 'icon', icon: faGear}}
            />
            <DSAccordionItemBody>
              <DSText size="body-default">General settings content.</DSText>
            </DSAccordionItemBody>
          </DSAccordionItem>
        </DSAccordion>
      </div>
    </div>

    <div>
      <DSText size="body-default-demi" tag="p">
        Custom header (no border)
      </DSText>
      <div style={{marginTop: 8, maxWidth: 500}}>
        <DSAccordion removeBorder>
          <DSAccordionItem itemKey="faq1">
            <DSAccordionItemCustomHeader>
              <DSText size="body-default-demi">What is Mercury?</DSText>
            </DSAccordionItemCustomHeader>
            <DSAccordionItemBody>
              <DSText size="body-default">
                Mercury is a financial technology company providing banking services.
              </DSText>
            </DSAccordionItemBody>
          </DSAccordionItem>
          <DSAccordionItem itemKey="faq2">
            <DSAccordionItemCustomHeader>
              <DSText size="body-default-demi">How do I get started?</DSText>
            </DSAccordionItemCustomHeader>
            <DSAccordionItemBody>
              <DSText size="body-default">
                Sign up at mercury.com to create an account.
              </DSText>
            </DSAccordionItemBody>
          </DSAccordionItem>
        </DSAccordion>
      </div>
    </div>
  </div>
)
