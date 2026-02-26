# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview

Mercury Vibe Design is a lightweight React prototype that mirrors Mercury's production design system. Designers clone it, run locally, and iterate on UI without backend complexity. There is no backend — all data comes from JSON files in `src/data/`.

## Common Commands

### Development

- `yarn dev` - Start Vite dev server (localhost:5173)
- `yarn build` - Production build (`tsc -b && vite build`)

### Code Quality

- `yarn lint` - Run ESLint on all TS/TSX files
- `yarn lint:fix` - ESLint with auto-fix
- `yarn lint:css` - Stylelint on CSS files
- `yarn typecheck` - TypeScript type-checking (`tsc -b`)
- `yarn format` - Prettier format all source files
- `yarn format:check` - Check formatting without writing
- `yarn fix` - Run format + lint:fix + lint:css + typecheck together

### Testing

- `yarn test:visual` - Run Playwright visual regression tests
- `yarn test:visual:update` - Update baseline screenshots
- `yarn test:visual:ui` - Open interactive Playwright test UI

## Architecture

```
src/
├── design-system/   # DS components (DSButton, DSTextInput, DSTable, etc.) — PRIMARY UI LIBRARY
│   ├── DS*/         # Each component: DSComponentName.tsx + .module.css
│   ├── shared/      # Shared helpers (DSInputLabel, DSVisualCheckbox, etc.)
│   ├── tokens/      # Color, spacing, media query tokens
│   └── utils/       # DSImageWithFallback, ScrollIntoView
├── components/
│   ├── core/        # Product-level components (Sidebar, TopNav, AccountCard, etc.)
│   └── ui/          # App-level wrappers (Icon, MercuryProBadge)
├── pages/           # Page components (Dashboard, Transactions, Cards, etc.)
├── features/        # Feature-specific modules (transactions toolbar, etc.)
├── data/            # Mock JSON data (accounts, transactions, users)
├── hooks/           # Custom React hooks
├── types/           # TypeScript type definitions
├── icons/           # Font Awesome Pro icon registry
├── context/         # React context providers
├── utils/           # Utility functions
├── lib/             # Library wrappers (component-registry, etc.)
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
- Layout/positioning: `DSFlex`, `DSStack`, `DSHStack`, `DSVStack` layout primitives (see Layout Primitives section)
- Text: `DSText` component with `size` and `color` props (see Typography section)
- Hover/focus/responsive: define in CSS files (`src/components.css`)

Reference files: `src/utilities.css`, `src/components.css`, `src/index.css`, `src/typography.css`

## Typography

All text must use the Arcadia font family. Never use Arial, Helvetica, or system defaults.

Font variables:
- `var(--ds-font-family-text)` — Arcadia (body text)
- `var(--ds-font-family-display)` — Arcadia Display (titles/headings)

### Always use `DSText`

Never write raw `<span>`, `<p>`, or other text elements with inline `style={{color: 'var(--ds-text-*)'}}`. Always use the `DSText` component from `@/design-system/DSText/DSText`.

```tsx
// BAD — raw element with inline color
<span className="text-label" style={{color: 'var(--ds-text-secondary)'}}>Label</span>

// GOOD — DSText component
<DSText size="label" color="text-secondary">Label</DSText>
```

`DSText` handles font family, size, weight, line height, and color automatically. It renders a `<span>` by default; use `tag` to change the element:

```tsx
<DSText tag="p" size="body-default" color="text-secondary">Paragraph</DSText>
<DSText tag="h2" size="title-main">Heading</DSText>
```

**When raw elements are acceptable:**
- Elements that need additional CSS classes beyond text styling (e.g., `<span className="text-title-hero flow-success-amount">`)
- Headings already styled by a CSS class without an inline color override (e.g., `<h3 className="text-title-minor">`)

### DSText Size Reference

| DSText `size` | CSS class equiv | px | Weight | Use Case |
|---------------|-----------------|-----|--------|----------|
| `title-hero` | `.text-title-hero` | 34 | 380 | Hero titles |
| `title-main` | `.text-title-main` | 28 | 380 | Page titles |
| `title-secondary` | `.text-title-secondary` | 19 | 400 | Section titles |
| `title-minor` | `.text-title-minor` | 17 | 400 | Subsection titles |
| `title-eyebrow` | `.text-title-eyebrow` | 12 | 480 | Eyebrow/overline |
| `body-large` | `.text-body-lg` | 17 | 400 | Large body |
| `body-large-demi` | `.text-body-lg-demi` | 17 | 480 | Large body bold |
| **`body-default`** | **`.text-body`** | **15** | **400** | **Default body** |
| `body-default-demi` | `.text-body-demi` | 15 | 480 | Default body bold |
| `body-secondary` | `.text-body-sm` | 14 | 400 | Small body |
| `body-secondary-demi` | `.text-body-sm-demi` | 14 | 480 | Small body bold |
| `label` | `.text-label` | 13 | 400 | Labels |
| `label-demi` | `.text-label-demi` | 13 | 480 | Labels bold |
| `tiny` | `.text-tiny` | 12 | 400 | Tiny text |
| `tiny-demi` | `.text-tiny-demi` | 12 | 480 | Tiny text bold |
| `micro` | `.text-micro` | 10 | 400 | Micro text |
| `micro-demi` | `.text-micro-demi` | 10 | 480 | Micro text bold |

### DSText Color Reference

| DSText `color` | CSS variable | Use Case |
|----------------|-------------|----------|
| *(omit)* | `--ds-text-default` | Default text (most content) |
| `text-secondary` | `--ds-text-secondary` | Supporting/secondary text |
| `text-tertiary` | `--ds-text-tertiary` | De-emphasized text |
| `text-emphasized` | `--ds-text-emphasized` | Emphasized text |
| `text-error` | `--ds-text-error` | Error messages |
| `text-success` | `--ds-text-success` | Success messages |
| `text-warning` | `--ds-text-warning` | Warning messages |
| `text-link` | `--ds-text-link` | Hyperlinks |

When using inline `fontSize`, always include `fontFamily`:
```tsx
style={{ fontFamily: 'var(--ds-font-family-text)', fontSize: 15 }}
```

## Icons

Always use the `Icon` component from `@/components/ui/icon` for app-level code. Import icons directly from `@fortawesome/pro-{style}-svg-icons`. Never generate inline SVGs.

```tsx
// App-level code: use the Icon wrapper
import {faHome} from '@fortawesome/pro-regular-svg-icons'
import {Icon} from '@/components/ui/icon'
<Icon icon={faHome} />

// DS components: use FontAwesomeIcon directly
import {faXmark} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
<FontAwesomeIcon icon={faXmark} />
```

### Available Packages

| Package | Style | Prefix |
|---------|-------|--------|
| `@fortawesome/pro-regular-svg-icons` | Regular | `far` |
| `@fortawesome/pro-solid-svg-icons` | Solid | `fas` |
| `@fortawesome/pro-light-svg-icons` | Light | `fal` |
| `@fortawesome/pro-duotone-svg-icons` | Duotone | `fad` |
| `@fortawesome/pro-thin-svg-icons` | Thin | `fat` |
| `@fortawesome/free-brands-svg-icons` | Brands | `fab` |

Any icon in these packages is available — just import it. No registry to update.

When both styles of the same icon are needed, use aliased imports:
```tsx
import {faXmark} from '@fortawesome/pro-regular-svg-icons'
import {faXmark as faXmarkSolid} from '@fortawesome/pro-solid-svg-icons'
```

### Sizes

| Size | Container | Icon | When to Use |
|---|---|---|---|
| `default` | 24x24px | 13px | Standard for most contexts |
| `small` | 20x20px | 11px | Only when explicitly specified for compact UI |

### Icon Colors

Use `--ds-icon-*` CSS variables:
```tsx
<Icon icon={faCheck} style={{ color: 'var(--ds-icon-success)' }} />
<Icon icon={faXmark} style={{ color: 'var(--ds-icon-error)' }} />
<Icon icon={faPlus} style={{ color: 'var(--ds-icon-primary)' }} />
```

## Layout Primitives

Use `DSFlex`, `DSStack`, `DSHStack`, and `DSVStack` for positioning and layout. Prefer these over raw `<div className="flex ...">` with utility classes.

```tsx
// BAD — raw div with utility classes
<div className="flex flex-col gap-4">
  <div className="flex items-center gap-2">...</div>
</div>

// GOOD — layout primitives
<DSStack gap="space-100">
  <DSHStack gap="space-50">...</DSHStack>
</DSStack>
```

### Component Hierarchy

| Component | Default Behavior | Use Case |
|-----------|-----------------|----------|
| `DSFlex` | `display: flex` (row) | Base flex container — full control over direction, alignment, wrapping |
| `DSStack` | `flex-direction: column` | Vertical stacking (most common layout) |
| `DSHStack` | `flex-direction: row` + `align-items: center` | Horizontal row with centered items (icons + text, nav bars) |
| `DSVStack` | `flex-direction: column` + `align-items: center` | Centered vertical stack (empty states, card content) |

### Props

All components accept standard HTML div attributes plus:

| Prop | Type | Available On |
|------|------|-------------|
| `gap` | `TBaseSpacingTokenName` (`space-25` ... `space-800`) | All |
| `justifyContent` | CSS `justify-content` values | `DSFlex`, `DSStack` |
| `alignItems` | CSS `align-items` values | `DSFlex`, `DSStack` |
| `flexDirection` | CSS `flex-direction` values | `DSFlex` |
| `flexWrap` | CSS `flex-wrap` values | `DSFlex`, `DSStack`, `DSHStack`, `DSVStack` |
| `as` | `ElementType` (default `'div'`) | All |
| `className` | `string` | All |

### Gap Token Reference

| Token | Value |
|-------|-------|
| `space-25` | 4px |
| `space-50` | 8px |
| `space-75` | 12px |
| `space-100` | 16px |
| `space-125` | 20px |
| `space-150` | 24px |
| `space-200` | 32px |

### Examples

```tsx
// Page section with title and content
<DSStack gap="space-150">
  <DSText size="title-main">Settings</DSText>
  <DSStack gap="space-100">
    <SettingsRow />
    <SettingsRow />
  </DSStack>
</DSStack>

// Row with avatar, text, and action
<DSHStack gap="space-100" justifyContent="space-between">
  <DSHStack gap="space-75">
    <DSAvatar />
    <DSText size="body-default">Jane Doe</DSText>
  </DSHStack>
  <DSButton variant={{style: 'tertiary', size: 'small'}}>Edit</DSButton>
</DSHStack>

// Centered empty state
<DSVStack gap="space-100">
  <Icon icon={faInbox} />
  <DSText size="body-default" color="text-secondary">No items yet</DSText>
</DSVStack>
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

- `src/design-system/` — **Design system components** (DSButton, DSTextInput, DSTable, etc.). Always prefer these over bespoke alternatives.
- `src/components/core/` — Product-level components (Sidebar, TopNav, AccountCard, Layout, etc.)
- `src/components/ui/` — App-level wrappers (Icon, MercuryProBadge only)

### New Component Checklist

For **DS components** (most new UI):
1. Create in `src/design-system/DSComponentName/` with co-located CSS Module
2. Follow the `ds-migration` skill conventions (see `src/design-system/README.md`)
3. Create demo in `src/lib/component-registry/demos/`
4. Register in `src/lib/component-registry/registry.ts`

For **product components**:
1. Create in `src/components/core/`
2. Export from `src/components/core/index.ts`
3. Compose from DS components wherever possible

### Component Structure

Reference: `src/design-system/DSButton/DSButton.tsx` for canonical DS example

**DS components** (`src/design-system/`):
- Co-located CSS Modules (`DSComponentName.module.css`)
- Use `classnames` (not `cn`) for className composition — matches mercury-web
- Use `FontAwesomeIcon` directly (not the `Icon` wrapper) — the wrapper adds sizing that doesn't work in compact DS contexts
- `React.forwardRef` when source component uses it
- Set `displayName`

**Product components** (`src/components/core/`):
- Use the `Icon` wrapper from `@/components/ui/icon`
- Use `classnames()` or `cn()` for className composition
- Styles in `src/components.css` or co-located CSS Modules

### Styling

- Use CSS variables for colors (`--ds-background-*`, `--ds-text-*`)
- Handle states in CSS: `:hover`, `:focus-visible`, `:disabled`, `[data-state]`
- Include transitions: `transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease`

## Pre-commit Workflow

A husky + lint-staged hook auto-formats staged files on commit:
- TS/TSX files: ESLint fix + Prettier + TypeScript typecheck
- CSS files: Stylelint fix + Prettier

## Task Completion

Run `yarn fix` **once, at the very end**, after all files have been written:
1. Finish ALL code changes first — do not run checks between steps
2. Run `yarn fix` (formats, lints, and typechecks in one pass)
3. Fix any errors and re-run `yarn fix` if needed

**Do NOT** run `yarn fix`, `yarn build`, `yarn lint`, `yarn typecheck`, or `yarn format` after each file edit or sub-task. These are expensive operations that add up fast. Save them for when you're done writing code. The pre-commit hook provides a safety net on commit regardless.

Only run individual commands (e.g. `yarn typecheck`) when debugging a specific failure from `yarn fix`.
