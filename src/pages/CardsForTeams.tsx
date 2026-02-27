import type {CardTemplate, CardTemplateCategory} from '@/data/cardsForTeams'
import {CARD_TEMPLATE_CATEGORIES, cardTemplates} from '@/data/cardsForTeams'
import DSButton from '@/design-system/DSButton/DSButton'
import DSCard from '@/design-system/DSCard/DSCard'
import {DSChip} from '@/design-system/DSChip/DSChip'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import DSPaymentCard from '@/design-system/DSPaymentCard/DSPaymentCard'
import DSText from '@/design-system/DSText/DSText'
import DSTextInput from '@/design-system/DSTextInput/DSTextInput'
import {
  faArrowLeft,
  faLock,
  faMagnifyingGlass,
  faPlus,
  faShieldCheck,
  faUsers,
} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {useMemo, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import styles from './CardsForTeams.module.css'

function formatAmount(amount: number): string {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
}

function faviconUrl(domain: string): string {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
}

function MerchantLogos({template}: {template: CardTemplate}) {
  if (template.merchantLogos.length === 0) {
    return null
  }

  return (
    <div className={styles.logoRow}>
      {template.merchantLogos.map(logo => (
        <div key={logo.domain} className={styles.logoCircle}>
          <img
            src={faviconUrl(logo.domain)}
            alt={logo.name}
            className={styles.logoImage}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  )
}

function RestrictionSection({template}: {template: CardTemplate}) {
  if (template.restrictionMode === 'merchant') {
    if (template.merchantRestrictions.length === 0) {
      return null
    }
    return (
      <div className={styles.restrictionSection}>
        <div className={styles.restrictionHeader}>
          <FontAwesomeIcon icon={faLock} className={styles.restrictionIcon} />
          <DSText size="label-demi" color="text-tertiary">
            Only works at
          </DSText>
        </div>
        <div className={styles.restrictionList}>
          {template.merchantRestrictions.map(name => {
            const logo = template.merchantLogos.find(
              l =>
                l.name === name || name.toLowerCase().includes(l.name.toLowerCase()),
            )
            return (
              <span key={name} className={styles.merchantTag}>
                {logo && (
                  <img
                    src={faviconUrl(logo.domain)}
                    alt=""
                    className={styles.merchantTagLogo}
                    loading="lazy"
                  />
                )}
                {name}
              </span>
            )
          })}
        </div>
      </div>
    )
  }

  if (template.categoryRestrictions.length === 0) {
    return null
  }

  return (
    <div className={styles.restrictionSection}>
      <div className={styles.restrictionHeader}>
        <FontAwesomeIcon icon={faShieldCheck} className={styles.restrictionIcon} />
        <DSText size="label-demi" color="text-tertiary">
          Spending categories
        </DSText>
      </div>
      <div className={styles.restrictionList}>
        {template.categoryRestrictions.map(cat => (
          <span key={cat} className={styles.categoryTag}>
            {cat}
          </span>
        ))}
      </div>
    </div>
  )
}

function TemplateCard({template}: {template: CardTemplate}) {
  const navigate = useNavigate()

  return (
    <DSCard
      border
      shadow={false}
      borderRadius="large"
      className={styles.templateCard}
      noHover
    >
      {/* Hero — colored bg, card preview, logos */}
      <div
        className={styles.cardHero}
        style={{backgroundColor: template.accentColor}}
      >
        <div className={styles.cardPreview}>
          <DSPaymentCard
            variant={template.cardVariant}
            lastFour="0000"
            cardholderName={template.name}
            organizationName="Your Company"
          />
        </div>
        <MerchantLogos template={template} />
      </div>

      {/* Body */}
      <div className={styles.cardBody}>
        <div className={styles.primaryInfo}>
          <DSText size="title-secondary">{template.name}</DSText>
          <DSText size="body-default" color="text-secondary">
            {template.description}
          </DSText>
        </div>

        {/* Spending limit */}
        <div className={styles.spendingLine}>
          <span className={styles.limitAmount}>
            {formatAmount(template.spendLimit)}
          </span>
          <span className={styles.limitFrequency}>{template.spendFrequency}</span>
        </div>

        <RestrictionSection template={template} />
      </div>

      {/* Footer */}
      <div className={styles.cardFooter}>
        <div className={styles.socialProof}>
          <FontAwesomeIcon icon={faUsers} className={styles.socialProofIcon} />
          <DSText size="label" color="text-tertiary">
            {template.socialProofCount} teams use this card
          </DSText>
        </div>
        <DSButton
          variant={{style: 'secondary', size: 'small'}}
          onClick={() => navigate('/cards')}
          style={{width: '100%'}}
        >
          Create card for team
        </DSButton>
      </div>
    </DSCard>
  )
}

export function CardsForTeams() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState<CardTemplateCategory | 'All'>(
    'All',
  )
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTemplates = useMemo(() => {
    let results = cardTemplates

    if (activeCategory !== 'All') {
      results = results.filter(t => t.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim()
      results = results.filter(
        t =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.merchantRestrictions.some(m => m.toLowerCase().includes(q)) ||
          t.categoryRestrictions.some(c => c.toLowerCase().includes(q)),
      )
    }

    return results
  }, [activeCategory, searchQuery])

  return (
    <div className={styles.page}>
      {/* Back + header */}
      <div>
        <DSButton
          variant={{
            style: 'tertiary',
            size: 'small',
            icon: {icon: faArrowLeft, side: 'left'},
          }}
          onClick={() => navigate('/cards')}
          style={{marginBottom: 8}}
        >
          Back to Cards
        </DSButton>
        <DSPageHeader title="Cards for Teams" />
      </div>

      {/* Hero */}
      <div className={styles.hero}>
        <DSText size="body-default" color="text-secondary">
          Pre-configured card templates designed for common team spending needs. Pick
          a template, customize limits, and issue cards to your team in seconds.
        </DSText>
      </div>

      {/* Toolbar: search + custom card CTA */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarTop}>
          <div className={styles.searchWrapper}>
            <DSTextInput
              placeholder="Search cards..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              iconProps={{icon: faMagnifyingGlass}}
            />
          </div>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faPlus, side: 'left'},
            }}
            onClick={() => navigate('/cards')}
          >
            Create custom team card
          </DSButton>
        </div>

        {/* Category filters */}
        <div className={styles.filterBar}>
          <DSChip
            as="button"
            label="All"
            active={activeCategory === 'All'}
            onClick={() => setActiveCategory('All')}
          />
          {CARD_TEMPLATE_CATEGORIES.map(cat => (
            <DSChip
              key={cat}
              as="button"
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>
      </div>

      {/* Card grid */}
      {filteredTemplates.length > 0 ? (
        <div className={styles.grid}>
          {filteredTemplates.map(template => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <DSText size="body-default" color="text-secondary">
            No card templates match your search.
          </DSText>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faPlus, side: 'left'},
            }}
            onClick={() => navigate('/cards')}
          >
            Create custom team card
          </DSButton>
        </div>
      )}
    </div>
  )
}
