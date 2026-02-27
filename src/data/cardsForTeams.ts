import type {TDSPaymentCardVariant} from '@/design-system/DSPaymentCard/types'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {
  faBolt,
  faBookOpen,
  faBus,
  faCalendarCheck,
  faCartShopping,
  faCloud,
  faMegaphone,
  faPlane,
  faShoppingCart,
  faUserGroup,
  faUtensils,
} from '@fortawesome/pro-regular-svg-icons'

export type SpendingFrequency =
  | 'per day'
  | 'per month'
  | 'per transaction'
  | 'per trip'
  | 'per event'

export type CardTemplateCategory =
  | 'Software'
  | 'Perks'
  | 'Travel'
  | 'Learning'
  | 'Operations'
  | 'Marketing'

export interface MerchantLogo {
  name: string
  domain: string
}

export type RestrictionMode = 'merchant' | 'category'

export interface CardTemplate {
  id: string
  name: string
  description: string
  category: CardTemplateCategory
  spendLimit: number
  spendFrequency: SpendingFrequency
  restrictionMode: RestrictionMode
  merchantRestrictions: string[]
  categoryRestrictions: string[]
  socialProofCount: string
  cardVariant: TDSPaymentCardVariant
  icon: IconDefinition
  merchantLogos: MerchantLogo[]
  accentColor: string
}

export const CARD_TEMPLATE_CATEGORIES: CardTemplateCategory[] = [
  'Software',
  'Perks',
  'Travel',
  'Learning',
  'Operations',
  'Marketing',
]

export const cardTemplates: CardTemplate[] = [
  {
    id: 'ai-spending',
    name: 'AI Spending Card',
    description:
      'Give your team access to AI tools with built-in spending controls.',
    category: 'Software',
    spendLimit: 100,
    spendFrequency: 'per month',
    restrictionMode: 'merchant',
    merchantRestrictions: [
      'OpenAI',
      'Anthropic',
      'Google AI',
      'Midjourney',
      'Perplexity',
    ],
    categoryRestrictions: [],
    socialProofCount: '12,400+',
    cardVariant: 'debitVirtual',
    icon: faBolt,
    merchantLogos: [
      {name: 'OpenAI', domain: 'openai.com'},
      {name: 'Anthropic', domain: 'anthropic.com'},
      {name: 'Google', domain: 'google.com'},
      {name: 'Midjourney', domain: 'midjourney.com'},
    ],
    accentColor: 'var(--ds-purple-base-100)',
  },
  {
    id: 'lunch-perk',
    name: 'Lunch Perk Card',
    description: 'A daily lunch benefit your team will love, capped per meal.',
    category: 'Perks',
    spendLimit: 20,
    spendFrequency: 'per day',
    restrictionMode: 'category',
    merchantRestrictions: [],
    categoryRestrictions: ['Restaurants', 'Food Delivery'],
    socialProofCount: '8,700+',
    cardVariant: 'debitVirtual',
    icon: faUtensils,
    merchantLogos: [
      {name: 'DoorDash', domain: 'doordash.com'},
      {name: 'Uber Eats', domain: 'ubereats.com'},
      {name: 'Grubhub', domain: 'grubhub.com'},
      {name: 'Sweetgreen', domain: 'sweetgreen.com'},
    ],
    accentColor: 'var(--ds-orange-base-100)',
  },
  {
    id: 'grocery-card',
    name: 'Grocery Card',
    description: 'Let employees pick up groceries for the office or team events.',
    category: 'Perks',
    spendLimit: 200,
    spendFrequency: 'per month',
    restrictionMode: 'category',
    merchantRestrictions: [],
    categoryRestrictions: ['Grocery Stores', 'Supermarkets'],
    socialProofCount: '6,300+',
    cardVariant: 'debitVirtual',
    icon: faCartShopping,
    merchantLogos: [
      {name: 'Whole Foods', domain: 'wholefoodsmarket.com'},
      {name: "Trader Joe's", domain: 'traderjoes.com'},
      {name: 'Instacart', domain: 'instacart.com'},
    ],
    accentColor: 'var(--ds-green-base-100)',
  },
  {
    id: 'mileage-transit',
    name: 'Mileage & Transit Card',
    description: 'Cover commute and local transportation costs for your team.',
    category: 'Travel',
    spendLimit: 150,
    spendFrequency: 'per month',
    restrictionMode: 'category',
    merchantRestrictions: [],
    categoryRestrictions: ['Rideshare', 'Public Transit', 'Gas Stations', 'Parking'],
    socialProofCount: '5,200+',
    cardVariant: 'debitVirtual',
    icon: faBus,
    merchantLogos: [
      {name: 'Uber', domain: 'uber.com'},
      {name: 'Lyft', domain: 'lyft.com'},
    ],
    accentColor: 'var(--ds-blue-base-100)',
  },
  {
    id: 'travel-expense',
    name: 'Travel Expense Card',
    description: 'Issue cards for business trips with travel-specific categories.',
    category: 'Travel',
    spendLimit: 3000,
    spendFrequency: 'per trip',
    restrictionMode: 'category',
    merchantRestrictions: [],
    categoryRestrictions: ['Airlines', 'Hotels', 'Car Rental', 'Ground Transport'],
    socialProofCount: '9,800+',
    cardVariant: 'creditVirtual',
    icon: faPlane,
    merchantLogos: [
      {name: 'United', domain: 'united.com'},
      {name: 'Delta', domain: 'delta.com'},
      {name: 'Marriott', domain: 'marriott.com'},
      {name: 'Hertz', domain: 'hertz.com'},
    ],
    accentColor: 'var(--ds-blue-base-100)',
  },
  {
    id: 'conference',
    name: 'Conference Card',
    description: 'Fund conference attendance including tickets, travel, and meals.',
    category: 'Learning',
    spendLimit: 2000,
    spendFrequency: 'per event',
    restrictionMode: 'category',
    merchantRestrictions: [],
    categoryRestrictions: ['Event Tickets', 'Hotels', 'Airlines', 'Restaurants'],
    socialProofCount: '3,100+',
    cardVariant: 'debitVirtual',
    icon: faCalendarCheck,
    merchantLogos: [
      {name: 'Eventbrite', domain: 'eventbrite.com'},
      {name: 'Luma', domain: 'lu.ma'},
    ],
    accentColor: 'var(--ds-green-base-100)',
  },
  {
    id: 'learning-development',
    name: 'Learning & Development',
    description: 'A dedicated budget for courses, books, and certifications.',
    category: 'Learning',
    spendLimit: 75,
    spendFrequency: 'per month',
    restrictionMode: 'category',
    merchantRestrictions: [],
    categoryRestrictions: ['Online Courses', 'Books & Media', 'Education'],
    socialProofCount: '6,500+',
    cardVariant: 'debitVirtual',
    icon: faBookOpen,
    merchantLogos: [
      {name: 'Udemy', domain: 'udemy.com'},
      {name: 'Coursera', domain: 'coursera.org'},
      {name: 'Amazon', domain: 'amazon.com'},
    ],
    accentColor: 'var(--ds-green-base-100)',
  },
  {
    id: 'saas-subscriptions',
    name: 'SaaS & Subscriptions',
    description:
      'Centralize software subscriptions with recurring charge visibility.',
    category: 'Software',
    spendLimit: 200,
    spendFrequency: 'per month',
    restrictionMode: 'category',
    merchantRestrictions: [],
    categoryRestrictions: ['Software & SaaS', 'Cloud Services', 'Developer Tools'],
    socialProofCount: '15,300+',
    cardVariant: 'debitVirtual',
    icon: faCloud,
    merchantLogos: [
      {name: 'Slack', domain: 'slack.com'},
      {name: 'Notion', domain: 'notion.so'},
      {name: 'Figma', domain: 'figma.com'},
      {name: 'GitHub', domain: 'github.com'},
    ],
    accentColor: 'var(--ds-purple-base-100)',
  },
  {
    id: 'office-supplies',
    name: 'Office Supplies Card',
    description: 'Let team leads order supplies without expense report friction.',
    category: 'Operations',
    spendLimit: 150,
    spendFrequency: 'per month',
    restrictionMode: 'merchant',
    merchantRestrictions: ['Amazon', 'Staples', 'Office Depot'],
    categoryRestrictions: [],
    socialProofCount: '4,800+',
    cardVariant: 'debitVirtual',
    icon: faShoppingCart,
    merchantLogos: [
      {name: 'Amazon', domain: 'amazon.com'},
      {name: 'Staples', domain: 'staples.com'},
    ],
    accentColor: 'var(--ds-beige-base-100)',
  },
  {
    id: 'marketing-spend',
    name: 'Marketing Spend Card',
    description: 'Dedicated ad and creative tool budgets for your marketing team.',
    category: 'Marketing',
    spendLimit: 500,
    spendFrequency: 'per month',
    restrictionMode: 'merchant',
    merchantRestrictions: ['Google Ads', 'Meta Ads', 'LinkedIn', 'Figma', 'Canva'],
    categoryRestrictions: [],
    socialProofCount: '7,200+',
    cardVariant: 'creditVirtual',
    icon: faMegaphone,
    merchantLogos: [
      {name: 'Google', domain: 'google.com'},
      {name: 'Meta', domain: 'meta.com'},
      {name: 'LinkedIn', domain: 'linkedin.com'},
      {name: 'Canva', domain: 'canva.com'},
    ],
    accentColor: 'var(--ds-red-base-100)',
  },
  {
    id: 'client-entertainment',
    name: 'Client Entertainment',
    description:
      'Wine, dine, and delight clients with a dedicated entertainment budget.',
    category: 'Perks',
    spendLimit: 250,
    spendFrequency: 'per month',
    restrictionMode: 'category',
    merchantRestrictions: [],
    categoryRestrictions: ['Restaurants', 'Entertainment', 'Events', 'Gifts'],
    socialProofCount: '4,100+',
    cardVariant: 'creditVirtual',
    icon: faUserGroup,
    merchantLogos: [],
    accentColor: 'var(--ds-orange-base-100)',
  },
]

export const allCategories: CardTemplateCategory[] = [
  ...new Set(cardTemplates.map(t => t.category)),
]
