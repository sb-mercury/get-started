# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview

Mercury Vibe Design is a lightweight React prototype that mirrors Mercury's production design system. Designers clone it, run locally, and iterate on UI without backend complexity. There is no backend — all data comes from JSON files in `src/data/`.

## Common Commands

### Development

- `yarn dev` - Start Vite dev server (localhost:5173)
- `yarn build` - Production build (`tsc -b && vite build`)
- `yarn preview` - Preview production build

### Code Quality

- `yarn lint` - Run ESLint on all TS/TSX files
- `yarn lint:fix` - ESLint with auto-fix
- `yarn lint:css` - Stylelint on CSS files
- `yarn format` - Prettier format all source files
- `yarn format:check` - Check formatting without writing
- `yarn fix` - Run format + lint:fix + lint:css together

### Testing

- `yarn test:visual` - Run Playwright visual regression tests
- `yarn test:visual:update` - Update baseline screenshots
- `yarn test:visual:ui` - Open interactive Playwright test UI

## Architecture

```
src/
├── components/
│   ├── core/        # Custom Mercury product components (Sidebar, TopNav, AccountCard, etc.)
│   ├── ui/          # shadcn/ui primitives (auto-generated, do not edit)
│   └── design-system/ # DS components (DSButton, DSTextInput, DSTable, etc.)
├── pages/           # Page components (Dashboard, Transactions, Cards, etc.)
├── data/            # Mock JSON data (accounts, transactions, users)
├── design-system/   # DS building blocks
├── hooks/           # Custom React hooks
├── types/           # TypeScript type definitions
├── icons/           # Font Awesome Pro icon registry
├── context/         # React context providers
├── features/        # Feature-specific modules
├── utils/           # Utility functions
├── lib/             # Library wrappers
├── tests/           # Visual regression test specs
├── index.css        # Design tokens (CSS custom properties)
├── typography.css   # Typography classes (Arcadia font family)
├── utilities.css    # Layout and spacing utility classes
├── components.css   # Component-specific styles
├── mixins.css       # CSS mixins (shadows, etc.)
└── animations.css   # Animation keyframes and classes
```

## Code Conventions

### TypeScript

- Path alias: `@/*` maps to `./src/*`
- Strict mode enabled with `noUnusedLocals` and `noUnusedParameters`
- Use `verbatimModuleSyntax` — type imports must use `import type`
- Never use `any` — use proper types or `unknown`

### Formatting (Prettier)

- No semicolons — `const x = 1` not `const x = 1;`
- Single quotes — `'hello'` not `"hello"`
- Print width: 85 — wrap lines at 85 characters
- No bracket spacing — `{a, b}` not `{ a, b }`
- Avoid arrow parens — `x => x` not `(x) => x` (parens only when required)
- Double quotes in JSX — `<div className="foo">`
- Trailing commas in multi-line (prettier default)

#### Import Order (auto-sorted by prettier)

```ts
// 1. Built-in Node modules
// 2. Third-party modules
// 3. Aliased imports (@/)
// 4. Relative imports
// 5. Current index
// 6. CSS imports (always last)
```

Type imports must be separate: `import type {Foo} from './types'`

### ESLint

- Curly braces required for all control flow — `if (x) { return }` not `if (x) return`
- Strict equality (`===`) required (except null checks)
- Self-closing JSX — `<Icon />` not `<Icon></Icon>`
- No unnecessary curly braces in JSX — `className="foo"` not `className={"foo"}`
- Explicit boolean JSX props — `disabled={false}` not omitting, `disabled` not `disabled={true}`
- Unused variables prefixed with `_` — `const [_first, second] = arr`
- `import type` for type-only imports

### CSS (Stylelint)

- Always use `var()` for custom properties
- No deprecated `color-mod()` — use `color-mix()` instead
- Nested selectors must start with `&`

### Lint Warnings

Treat all lint warnings as errors. Any warnings introduced by your changes must be resolved before you are done. Resolve existing warnings as you encounter them in files you are updating.

## No Tailwind CSS

This project has migrated away from Tailwind CSS entirely. Never use Tailwind patterns:

- No Tailwind color tokens (`text-gray-500`, `bg-slate-100`)
- No responsive prefixes (`sm:`, `md:`, `lg:`)
- No state prefixes (`hover:`, `focus:`, `data-[state=...]`)
- No arbitrary values (`bg-[#color]`, `w-[256px]`, `rounded-[10px]`)

Instead use:
- Layout/spacing: utility classes from `src/utilities.css` (`flex`, `gap-4`, `p-4`)
- Colors: CSS custom properties via inline styles (`var(--ds-text-default)`)
- Hover/focus/responsive: define in CSS files (`src/components.css`)
- Typography: design system classes (`text-body`, `text-title-secondary`)

Reference files: `src/utilities.css`, `src/components.css`, `src/index.css`, `src/typography.css`

## Typography

All text must use the Arcadia font family. Never use Arial, Helvetica, or system defaults.

Font variables:
- `var(--ds-font-family-text)` — Arcadia (body text)
- `var(--ds-font-family-display)` — Arcadia Display (titles/headings)

### Available Classes

| Class | Size | Weight | Line Height | Use Case |
|-------|------|--------|-------------|----------|
| `.text-title-hero` | 34px | 380 | 44px | Hero titles |
| `.text-title-main` | 28px | 380 | 36px | Page titles |
| `.text-title-secondary` | 19px | 400 | 28px | Section titles |
| `.text-title-minor` | 17px | 400 | 28px | Subsection titles |
| `.text-title-eyebrow` | 12px | 480 | 24px | Eyebrow/overline (uppercase) |
| `.text-body-lg` | 17px | 400 | 28px | Large body |
| `.text-body-lg-demi` | 17px | 480 | 28px | Large body bold |
| `.text-body` | 15px | 400 | 24px | **Default body** |
| `.text-body-demi` | 15px | 480 | 24px | Default body bold |
| `.text-body-sm` | 14px | 400 | 20px | Small body |
| `.text-body-sm-demi` | 14px | 480 | 20px | Small body bold |
| `.text-label` | 13px | 400 | 20px | Labels |
| `.text-label-demi` | 13px | 480 | 20px | Labels bold |
| `.text-tiny` | 12px | 400 | 20px | Tiny text |
| `.text-tiny-demi` | 12px | 480 | 20px | Tiny text bold |
| `.text-micro` | 10px | 400 | 20px | Micro text |
| `.text-micro-demi` | 10px | 480 | 20px | Micro text bold |

When using inline `fontSize`, always include `fontFamily`:
```tsx
style={{ fontFamily: 'var(--ds-font-family-text)', fontSize: 15 }}
```

## Icons

Always use the `Icon` component from `@/components/ui/icon`. Always import icons from `@/icons` — never from `@fortawesome/*` directly. Never generate inline SVGs.

### Sizes

| Size | Container | Icon | When to Use |
|---|---|---|---|
| `default` | 24x24px | 13px | Standard for most contexts |
| `small` | 20x20px | 11px | Only when explicitly specified for compact UI |

### Available Icons

**Regular (far):** faHome, faChartBar, faCreditCard, faBuilding, faEnvelope, faFileText, faBookmark, faBell, faUser, faFile, faCalendar, faSquare, faCircle, faCircleQuestion, faClock, faPaperPlane, faGear, faMessage, faArrowUpFromBracket, faCircleUp, faTag

**Solid (fas):** faInbox, faList, faArrowRightArrowLeft, faChartLine, faRotateRight, faBookOpen, faChevronDown, faChevronUp, faChevronLeft, faChevronRight, faLayerGroup, faPalette, faFont, faMagnifyingGlass, faXmark, faGlobe, faBuildingColumns, faUserCircle, faArrowTrendUp, faArrowTrendDown, faRightLeft, faPlus, faEllipsis, faEllipsisVertical, faSnowflake, faPencil, faCopy, faLink, faCircleCheck, faGreaterThanEqual, faDollarSign, faSpinner, faGavel, faPaperclip, faEquals, faLessThanEqual, faArrowUp, faArrowUpRight, faArrowDownRight, faSort, faSliders, faFilter, faBars, faBarsFilter, faDownload, faCaretDown, faCheck, faTerminal, faWindowMaximize, faArrowUpFromLine, faUpRightAndDownLeftFromCenter, faDownLeftAndUpRightToCenter, faMicrophone, faArrowTurnDownLeft, faCircleInfo, faEye, faEyeSlash, faArrowLeft, faArrowRight, faChartColumn, faArrowLeftToLine, faArrowsLeftRight, faTrashCan, faPenToSquare, faArrowDown, faShareNodes, faLock, faUnlock, faShield, faStar, faHeart, faCircleExclamation, faTriangleExclamation, faCircleXmark, faPrint, faReceipt, faMoneyBill, faWallet, faHandHoldingDollar, faLandmark, faPiggyBank, faMoneyBillTransfer, faClockRotateLeft, faFileInvoiceDollar, faUsers, faUserPlus, faUserMinus, faUserGear, faAddressBook, faGrip, faTableCells, faChartPie, faArrowDownArrowUp, faBolt, faWandMagicSparkles, faCode, faDatabase, faServer, faCloud, faPlug, faKey, faThumbtack, faFlag, faLocationDot, faPhone, faImage, faCamera, faVideo, faMusic, faVolumeHigh, faWifi, faBatteryFull, faThumbsUp, faThumbsDown, faUniversity

**Brands (fab):** faWindows

To add a missing icon: add it to `iconMapping` in `src/icons/generate-icons.cjs`, then run `node src/icons/generate-icons.cjs`.

### Icon Colors

Use `--ds-icon-*` CSS variables:
```tsx
<Icon icon={faCheck} style={{ color: 'var(--ds-icon-success)' }} />
<Icon icon={faXmark} style={{ color: 'var(--ds-icon-error)' }} />
<Icon icon={faPlus} style={{ color: 'var(--ds-icon-primary)' }} />
```

## Border Radius

Use only the 4-tier system. Never use arbitrary values.

| Name | Value | Class | Variable | When to Use |
|------|-------|-------|----------|-------------|
| Small | 4px | `rounded-sm` | `var(--ds-border-radius-small)` | Compact elements (checkboxes, small badges) |
| **Medium** | **8px** | **`rounded-md`** | **`var(--ds-border-radius-medium)`** | **DEFAULT — buttons, inputs, cards, modals** |
| Large | 12px | `rounded-lg` | `var(--ds-border-radius-large)` | Large containers when specified |
| Round | 9999px | `rounded-full` | `var(--ds-border-radius-round)` | Circular elements (avatars, pills) |

## Component Development

### Directory Structure

- `src/components/ui/` — Base UI primitives (buttons, inputs, badges)
- `src/components/core/` — Business components (AccountCard, TransactionRow)

### New Component Checklist

1. Create component in appropriate directory
2. Export from index file (`src/components/core/index.ts` for core)
3. Add to component registry: `src/lib/component-registry.tsx`

### Component Structure

Reference: `src/components/ui/ds-button.tsx` for canonical example

- Props interface extends `React.ComponentProps<"element">`
- Use `data-slot="ds-component-name"` attribute
- Use `data-variant` and `data-size` for debugging
- Use `classnames()` for className composition
- Spread `...props` to allow standard HTML attributes
- Named exports only

### Styling

All styles in `src/components.css`, not inline.

- Use CSS variables for colors (`--ds-background-*`, `--ds-text-*`)
- Handle states in CSS: `:hover`, `:focus-visible`, `:disabled`, `[data-state]`
- Include transitions: `transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease`

## Pre-commit Workflow

A husky + lint-staged hook auto-formats staged files on commit:
- TS/TSX files: ESLint fix + Prettier
- CSS files: Stylelint fix + Prettier

## Task Completion

After finishing work:
1. Run `yarn build` to verify TypeScript compiles and Vite builds
2. Run `yarn format` on changed files
3. Treat all lint warnings as errors — resolve any warnings your changes introduce
