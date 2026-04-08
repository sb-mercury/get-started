import {Icon} from '@/components/ui/icon'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSHStack from '@/design-system/DSHStack/DSHStack'
import DSStack from '@/design-system/DSStack/DSStack'
import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faChevronDown,
  faCode,
  faCreditCard,
  faEye,
  faFileInvoiceDollar,
  faGem,
  faLink,
  faPalette,
  faPlus,
  faRepeat,
  faShieldCheck,
  faUsers,
} from '@fortawesome/pro-regular-svg-icons'
import classnames from 'classnames'
import {useCallback, useEffect, useRef, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import styles from './InvoicingGetStarted.module.css'

interface QuickAction {
  icon: IconDefinition
  title: string
  shortTitle: string
  description: string
  sectionId: string
  actionPath: string
  actionLabel: string
  badge?: string
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    icon: faFileInvoiceDollar,
    title: 'One-time invoice',
    shortTitle: 'One-time invoice',
    description: 'Bill a customer once with a professional, branded invoice.',
    sectionId: 'create',
    actionPath: '/workflows/invoicing/new',
    actionLabel: 'Create invoice',
  },
  {
    icon: faRepeat,
    title: 'Recurring series',
    shortTitle: 'Recurring series',
    description: 'Auto-send invoices on a schedule — weekly, monthly, or custom.',
    sectionId: 'recurring',
    actionPath: '/workflows/invoicing/recurring/new',
    actionLabel: 'Set up series',
    badge: 'Plus',
  },
  {
    icon: faLink,
    title: 'Payment link',
    shortTitle: 'Payment link',
    description: 'Skip the invoice — just share a link to collect a payment.',
    sectionId: 'payment-link',
    actionPath: '/workflows/invoicing/payment-link/new',
    actionLabel: 'Create link',
  },
]

interface Feature {
  icon: IconDefinition
  title: string
  description: string
}

const CREATE_FEATURES: Feature[] = [
  {
    icon: faPalette,
    title: 'Your branding, your way',
    description:
      'Add your logo and color scheme so every invoice looks like it came straight from your brand.',
  },
  {
    icon: faCreditCard,
    title: 'Flexible payment methods',
    description:
      'Customers pay by card, ACH, wire, Apple Pay, or Google Pay — whatever works for them.',
  },
  {
    icon: faEye,
    title: 'Real-time status tracking',
    description: "See who viewed, who paid, and who's overdue — all in one place.",
  },
]

const PAYMENT_LINK_FEATURES: Feature[] = [
  {
    icon: faLink,
    title: 'Share a link, get paid',
    description: 'Generate a unique link and send it via email, text, or chat.',
  },
  {
    icon: faCreditCard,
    title: 'Same payment flexibility',
    description: 'Customers can pay by card, ACH, wire, Apple Pay, or Google Pay.',
  },
  {
    icon: faEye,
    title: 'Know when they pay',
    description:
      'Get notified the moment your customer opens and completes payment.',
  },
]

interface UpgradeFeature {
  icon: IconDefinition
  title: string
  description: string
}

const UPGRADE_FEATURES: UpgradeFeature[] = [
  {
    icon: faRepeat,
    title: 'Recurring invoices',
    description:
      'Set it and forget it — invoices go out automatically at your chosen frequency.',
  },
  {
    icon: faCode,
    title: 'Invoicing API',
    description: 'Create, send, and track invoices programmatically for any scale.',
  },
  {
    icon: faShieldCheck,
    title: 'ACH debit collection',
    description:
      'Pull payments directly from customer accounts — no chasing required.',
  },
  {
    icon: faUsers,
    title: 'Team permissions',
    description:
      'Grant your finance team or bookkeepers the exact access they need.',
  },
]

interface FaqItem {
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is Mercury Invoicing?',
    answer:
      'Mercury Invoicing lets you create, send, and track professional invoices directly from your Mercury account. Payments are automatically matched to invoices, so reconciliation happens without extra work.',
  },
  {
    question: 'How do I get started with invoicing?',
    answer:
      'Just click "Create your first invoice" above. You can customize it with your branding, add line items, and send it to your customer in minutes. No setup or integration required.',
  },
  {
    question: 'Which payment methods can customers use?',
    answer:
      'Your customers can pay by credit card, ACH transfer, wire transfer, Apple Pay, or Google Pay. With a Plus or Pro plan, you can also enable ACH debit to pull payments directly.',
  },
  {
    question: 'What does invoicing cost?',
    answer:
      'Basic invoicing is free with every Mercury account — unlimited invoices, no monthly fee. For advanced features like recurring invoices, ACH debit, and the invoicing API, upgrade to Mercury Plus starting at $29.90/month.',
  },
  {
    question: 'Can I record invoices paid outside Mercury?',
    answer:
      'Yes. If a customer pays you outside of Mercury (e.g. by check or a separate bank transfer), you can manually mark the invoice as paid to keep your records accurate.',
  },
  {
    question: 'Does invoicing integrate with accounting software?',
    answer:
      'Mercury automatically syncs invoice payments with QuickBooks, Xero, and NetSuite so your books stay up to date without manual data entry.',
  },
]

export function InvoicingGetStarted() {
  const cardsRef = useRef<HTMLDivElement>(null)
  const [stickyVisible, setStickyVisible] = useState(false)
  const [activeSection, setActiveSection] = useState('create')

  useEffect(() => {
    const cards = cardsRef.current
    if (!cards) {
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setStickyVisible(!entry.isIntersecting)
      },
      {threshold: 0},
    )
    observer.observe(cards)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sectionIds = ['create', 'recurring', 'payment-link']
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      {rootMargin: '-120px 0px -60% 0px'},
    )
    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
      }
    }
    return () => observer.disconnect()
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({behavior: 'smooth'})
  }, [])

  return (
    <div className={styles.page}>
      <DSStack className={styles.container}>
        <StickyNav
          visible={stickyVisible}
          activeSection={activeSection}
          onNavigate={scrollTo}
        />

        <DSStack gap="space-200">
          <HeroSection cardsRef={cardsRef} />
        </DSStack>

        <DSStack gap="space-100" style={{paddingTop: 48}}>
          <div className={styles.sectionCard}>
            <CreateInvoiceSection />
          </div>

          <div className={styles.sectionCard}>
            <RecurringSection onNavigate={scrollTo} />
          </div>

          <div className={styles.sectionCard}>
            <PaymentLinkSection />
          </div>

          <div className={styles.sectionCard}>
            <FaqSection />
          </div>
        </DSStack>
      </DSStack>
    </div>
  )
}

function StickyNav({
  visible,
  activeSection,
  onNavigate,
}: {
  visible: boolean
  activeSection: string
  onNavigate: (id: string) => void
}) {
  return (
    <div
      className={classnames(styles.stickyNav, visible && styles.stickyNavVisible)}
    >
      {QUICK_ACTIONS.map(action => (
        <button
          key={action.sectionId}
          type="button"
          className={classnames(
            styles.stickyNavItem,
            activeSection === action.sectionId && styles.stickyNavItemActive,
          )}
          onClick={() => onNavigate(action.sectionId)}
        >
          <Icon
            icon={action.icon}
            size="small"
            style={{
              color:
                activeSection === action.sectionId
                  ? 'var(--ds-icon-primary)'
                  : 'var(--ds-icon-secondary)',
            }}
          />
          <DSText
            size="body-secondary-demi"
            color={activeSection === action.sectionId ? undefined : 'text-secondary'}
          >
            {action.shortTitle}
          </DSText>
          {action.badge && <DSBadge badgeType="pearl" label={action.badge} />}
        </button>
      ))}
    </div>
  )
}

function HeroSection({
  cardsRef,
}: {
  cardsRef: React.RefObject<HTMLDivElement | null>
}) {
  const navigate = useNavigate()

  return (
    <DSStack gap="space-200">
      <DSStack gap="space-75">
        <DSText tag="h1" size="title-hero">
          Effortless invoicing built into your business accounts
        </DSText>
        <DSText size="body-large" color="text-secondary">
          Send polished invoices, track what you&#39;re owed, and get paid the way
          you want — all from where you manage your banking.
        </DSText>
      </DSStack>

      <DSStack gap="space-50">
        <DSText size="label-demi" color="text-secondary">
          Choose how to get paid
        </DSText>
        <div ref={cardsRef} className={styles.quickActionGrid}>
          {QUICK_ACTIONS.map(action => (
            <div key={action.sectionId} className={styles.quickActionCard}>
              <button
                type="button"
                className={styles.quickActionMain}
                onClick={() => navigate(action.actionPath)}
              >
                <div className={styles.quickActionIcon}>
                  <Icon
                    icon={action.icon}
                    style={{color: 'var(--ds-icon-primary)'}}
                  />
                </div>
                <DSStack gap="space-25">
                  <DSHStack gap="space-50">
                    <DSText size="body-large-demi">{action.title}</DSText>
                    {action.badge && (
                      <DSBadge badgeType="pearl" label={action.badge} />
                    )}
                  </DSHStack>
                  <DSText size="body-default" color="text-secondary">
                    {action.description}
                  </DSText>
                </DSStack>
                <DSHStack gap="space-50" className={styles.quickActionArrow}>
                  <DSText size="body-secondary-demi" color="text-link">
                    {action.actionLabel}
                  </DSText>
                  <Icon
                    icon={faArrowRight}
                    size="small"
                    style={{color: 'var(--ds-text-link)'}}
                  />
                </DSHStack>
              </button>
              <div className={styles.quickActionFooter}>
                <button
                  type="button"
                  className={styles.quickActionFooterLink}
                  onClick={() =>
                    document
                      .getElementById(action.sectionId)
                      ?.scrollIntoView({behavior: 'smooth'})
                  }
                >
                  <DSText size="label" color="text-secondary">
                    Learn more ↓
                  </DSText>
                </button>
                {action.sectionId === 'create' && (
                  <button
                    type="button"
                    className={styles.quickActionFooterLink}
                    onClick={() => navigate('/workflows/invoicing/demo')}
                  >
                    <DSText size="label" color="text-secondary">
                      View demo
                    </DSText>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </DSStack>
    </DSStack>
  )
}

function FeatureCard({feature}: {feature: Feature}) {
  return (
    <div className={styles.featureCard}>
      <div className={styles.iconContainer}>
        <Icon icon={feature.icon} style={{color: 'var(--ds-icon-primary)'}} />
      </div>
      <DSStack gap="space-25">
        <DSText size="body-default-demi">{feature.title}</DSText>
        <DSText size="body-secondary" color="text-secondary">
          {feature.description}
        </DSText>
      </DSStack>
    </div>
  )
}

function CreateInvoiceSection() {
  return (
    <DSStack gap="space-200" id="create">
      <DSStack gap="space-75">
        <DSText tag="h2" size="title-main">
          One-time invoice
        </DSText>
        <DSText size="body-default" color="text-secondary">
          Create a professional, branded invoice in minutes. Add line items, send it
          to your customer with a built-in payment link, and get notified when they
          pay — no back-and-forth.
        </DSText>
        <DSHStack gap="space-75" style={{paddingTop: 8}}>
          <DSButton
            variant={{
              style: 'primary',
              size: 'large',
              icon: {icon: faPlus, side: 'left'},
            }}
          >
            Create your first invoice
          </DSButton>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'large',
              icon: {icon: faArrowUpRightFromSquare, side: 'left'},
            }}
          >
            Explore demo
          </DSButton>
        </DSHStack>
      </DSStack>

      <div className={styles.featureGrid}>
        {CREATE_FEATURES.map(f => (
          <FeatureCard key={f.title} feature={f} />
        ))}
      </div>
    </DSStack>
  )
}

function RecurringSection({onNavigate}: {onNavigate: (id: string) => void}) {
  return (
    <DSStack gap="space-200" id="recurring">
      <DSStack gap="space-75">
        <DSHStack gap="space-50">
          <DSText tag="h2" size="title-main">
            Recurring series
          </DSText>
          <DSBadge badgeType="pearl" label="Plus" />
        </DSHStack>
        <DSText size="body-default" color="text-secondary">
          Set it once and bill automatically. Create a recurring series and Mercury
          sends invoices on schedule — weekly, monthly, or at a custom frequency.
          Your customers get a consistent payment experience and you save time.
        </DSText>
      </DSStack>

      <div className={styles.upgradeSection}>
        <DSStack gap="space-150">
          <DSStack gap="space-50">
            <DSHStack gap="space-50">
              <Icon icon={faGem} style={{color: 'var(--ds-purple-magic-600)'}} />
              <DSText size="title-minor">Unlock with Mercury Plus</DSText>
            </DSHStack>
            <DSText size="body-default" color="text-secondary">
              Recurring invoices are part of Mercury Plus, which also includes
              powerful tools to streamline your entire billing workflow.
            </DSText>
          </DSStack>

          <div className={styles.upgradeFeatureGrid}>
            {UPGRADE_FEATURES.map(feat => (
              <div key={feat.title} className={styles.upgradeFeatureItem}>
                <div className={styles.upgradeFeatureIcon}>
                  <Icon
                    icon={feat.icon}
                    size="small"
                    style={{
                      color: 'var(--ds-purple-magic-600)',
                    }}
                  />
                </div>
                <DSStack gap="space-25">
                  <DSText size="body-default-demi">{feat.title}</DSText>
                  <DSText size="body-secondary" color="text-secondary">
                    {feat.description}
                  </DSText>
                </DSStack>
              </div>
            ))}
          </div>

          <div className={styles.divider} />

          <DSHStack gap="space-100" justifyContent="space-between">
            <DSStack gap="space-25">
              <DSText size="body-default-demi">
                Mercury Plus starts at $29.90/mo
              </DSText>
              <DSText size="body-secondary" color="text-secondary">
                Billed annually. Cancel anytime.
              </DSText>
            </DSStack>
            <DSHStack gap="space-75">
              <DSButton variant={{style: 'primary', size: 'large'}}>
                Upgrade to Plus
              </DSButton>
              <DSButton
                variant={{style: 'tertiary', size: 'large'}}
                onClick={() => onNavigate('faq')}
              >
                Learn more
              </DSButton>
            </DSHStack>
          </DSHStack>
        </DSStack>
      </div>
    </DSStack>
  )
}

function PaymentLinkSection() {
  return (
    <DSStack gap="space-200" id="payment-link">
      <DSStack gap="space-75">
        <DSText tag="h2" size="title-main">
          Payment link
        </DSText>
        <DSText size="body-default" color="text-secondary">
          Collect a payment without a full invoice. Create a payment link with a
          single amount, share it however you like, and your customer pays instantly
          — no line items, no PDF required.
        </DSText>
        <div style={{paddingTop: 8}}>
          <DSButton
            variant={{
              style: 'primary',
              size: 'large',
              icon: {icon: faLink, side: 'left'},
            }}
          >
            Create payment link
          </DSButton>
        </div>
      </DSStack>

      <div className={styles.featureGrid}>
        {PAYMENT_LINK_FEATURES.map(f => (
          <FeatureCard key={f.title} feature={f} />
        ))}
      </div>
    </DSStack>
  )
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <DSStack gap="space-150" id="faq">
      <DSText tag="h2" size="title-main">
        Frequently asked questions
      </DSText>

      <div className={styles.faqList}>
        {FAQ_ITEMS.map((item, index) => (
          <div key={item.question} className={styles.faqItem}>
            <button
              type="button"
              className={styles.faqQuestion}
              onClick={() => setOpenIndex(prev => (prev === index ? null : index))}
            >
              <DSText size="body-default-demi">{item.question}</DSText>
              <Icon
                icon={faChevronDown}
                size="small"
                className={classnames(
                  styles.faqChevron,
                  openIndex === index && styles.faqChevronOpen,
                )}
                style={{color: 'var(--ds-icon-secondary)'}}
              />
            </button>
            {openIndex === index && (
              <div className={styles.faqAnswer}>
                <DSText size="body-default" color="text-secondary">
                  {item.answer}
                </DSText>
              </div>
            )}
          </div>
        ))}
      </div>
    </DSStack>
  )
}
