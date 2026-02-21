---
name: ds-migration
description: Migrate or update a design system component from mercury-web to mercury-vibe-design. Covers source analysis, stripping app-level concerns, dependency swaps, CSS Module creation, gallery registration, and verification.
---

# DS Component Migration

Migrate a component from `mercury-web/src/design-system/` into `mercury-vibe-design/src/design-system/`.

The goal is **visual and behavioural fidelity** with the production design system, minus app-level integrations that don't exist in this sandbox.

---

## 0. Prerequisites Check

Before touching any code, verify that every DS dependency the source component imports has already been migrated.

1. Open the source component directory in mercury-web.
2. List every `import ... from '~/design-system/...'` in the `.tsx` files (excluding tests/stories).
3. Cross-reference against `docs/MIGRATION_INVENTORY.md` → "Already Migrated" section.
4. If a dependency is **missing**, either migrate it first or flag it as a blocker. Do not stub or mock missing DS dependencies.

Already-migrated shared helpers available for use:
- `DSText` — `@/design-system/DSText/DSText`
- `DSDefaultInputError` — `@/design-system/shared/DSDefaultInputError/DSDefaultInputError`
- `DSInputLabel` — `@/design-system/shared/DSInputLabel/DSInputLabel`
- `DSInputHelpText` — `@/design-system/shared/DSInputHelpText/DSInputHelpText`
- `DSInputPopoverError` — `@/design-system/shared/DSInputPopoverError/DSInputPopoverError`
- `DSVisualCheckbox` — `@/design-system/shared/DSVisualCheckbox/DSVisualCheckbox`
- `copyTextToClipboard` — `@/design-system/shared/utils/copyTextToClipboard`
- `highlightText` — `@/design-system/shared/utils/highlightText`
- `DSImageWithFallback` — `@/design-system/utils/DSImageWithFallback`
- `ScrollIntoView` — `@/design-system/utils/ScrollIntoView`

All token sets (colors, fonts, spacing, shadows, borderRadius, mediaQueries, loading) are migrated.

---

## 1. Source Analysis

Read **all** files in the source component's directory in mercury-web:

```
mercury-web/src/design-system/DSComponentName/
├── index.tsx            ← main component
├── styles.module.css    ← styles (source of truth for CSS)
├── types.ts             ← type definitions
├── mixins.css           ← PostCSS mixins (if any)
├── Subcomponents/       ← child components (flatten if simple)
├── *.test.tsx           ← skip (do not migrate tests)
├── *.stories.tsx        ← skip (do not migrate stories)
└── index.stories.module.css ← skip
```

Note:
- **Component hierarchy**: Some components split into Base + concrete variants (e.g. `DSButtonBase` + `DSButton` + `DSButtonLink`). Flatten into a single file when the sub-variants aren't needed here.
- **CSS mixins**: mercury-web uses `@define-mixin` / `@mixin` via `postcss-mixins`. These must be inlined or converted to standard CSS nesting. Do NOT use `@mixin` syntax in mercury-vibe-design CSS Modules.
- **Import aliases**: mercury-web uses `~/...` path aliases. This repo uses `@/...`.

---

## 2. What to Strip

### MUST REMOVE (app-level concerns that don't exist here)

| Category | Examples | Action |
|----------|----------|--------|
| **Analytics / tracking** | `trackEvent()`, Segment calls, `useAnalytics` | Delete all calls and imports |
| **Error reporting** | Sentry, Bugsnag, `reportError()` | Delete all calls and imports |
| **Form framework wrappers** | `DSSelectForForm`, `DSTextInputForForm`, `ProvideForm`, `MercuryForm` bindings | Do not migrate the `ForForm` variant at all |
| **Session replay masking** | `data-sentry-mask`, `data-fullstory-mask`, `data-dd-privacy` attributes | Remove attributes |
| **Feature flags** | `useFeatureFlag()`, `LaunchDarkly` | Remove conditionals, keep the default/enabled branch |
| **Internal test utilities** | `dataTestId` / `dataTestIds` props and their wiring | Remove prop and all `data-testid` attribute assignments |
| **Router integration** | `useNavigate`, `useLocation`, `<Link to=...>` from react-router | Replace with `<a href>` or make the link prop-driven |
| **Server state** | React Query hooks, API calls, GraphQL | Replace with prop-driven data |
| **Internal utility re-exports** | `import {isEmpty} from '~/utils'`, `import {upperFirst} from '~/utils'` | Replace with inline logic or a local helper |

### MUST KEEP

| Category | Why |
|----------|-----|
| All visual CSS (tokens, spacing, sizing, colors, shadows, transitions) | Visual fidelity is the entire point |
| All interactive states (hover, focus, focus-visible, active, disabled) | Behaviour fidelity |
| Keyboard navigation and ARIA attributes | Accessibility |
| `classNames` object prop shape (when source uses it) | API fidelity with source |
| `React.forwardRef` | Consumers need ref access |
| `displayName` | DevTools debugging |

---

## 3. Dependency Swaps

| mercury-web | mercury-vibe-design | Notes |
|-------------|---------------------|-------|
| `import classnames from 'classnames'` | `import {cn} from '@/lib/utils'` | Same API (`cn(a, b && c)`) |
| `import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'` | `import {Icon} from '@/components/ui/icon'` | Use `<Icon icon={faX} />` instead of `<FontAwesomeIcon icon={faX} />` |
| `import {faX} from '~/icons'` or `'@fortawesome/...'` | `import {faX} from '@/icons'` | All icons come from the project registry. If the icon isn't in `@/icons`, add it to `src/icons/generate-icons.cjs` and regenerate |
| `import DSText from '~/design-system/DSText'` | `import DSText from '@/design-system/DSText/DSText'` | Direct file import |
| `import styles from './styles.module.css'` | `import styles from './DSComponentName.module.css'` | Rename file to match component name |
| `import {something} from '~/design-system/tokens/...'` | Check if token exists in `src/index.css` as a CSS variable | Most tokens are CSS vars, not TS imports |
| `@import '~/design-system/tokens/shadows/mixins.css'` + `@mixin shadow-L1` | Use `box-shadow: var(--ds-shadow-L1)` directly | Shadow tokens are CSS vars in this repo |
| `@import '~/styles/mixins.css'` + `@mixin focus-ring-*` / `@mixin visually-hidden` / `@mixin transparent-outline` | Inline the CSS. See existing components for patterns | No global mixin imports |
| Third-party UI libraries (Ariakit, Radix, etc.) | Keep the same library | Behaviour parity. Install if not already a dependency |

---

## 4. File Structure

Create the component at:

```
src/design-system/DSComponentName/
├── DSComponentName.tsx           ← single component file
├── DSComponentName.module.css    ← co-located CSS Module
└── (optional) types.ts           ← only if types are large/shared
```

### TSX conventions

```tsx
/**
 * Design System — ComponentName
 * Migrated from mercury-web/src/design-system/DSComponentName/
 *
 * [Brief note on what was changed: flattened, removed analytics, etc.]
 */
import {cn} from '@/lib/utils'
import * as React from 'react'
import styles from './DSComponentName.module.css'

// ... types ...

// ... component (use React.forwardRef when source does) ...

DSComponentName.displayName = 'DSComponentName'

export default DSComponentName
```

### CSS Module conventions

- **Copy the source `styles.module.css` as closely as possible.** Rename to `DSComponentName.module.css`.
- Inline any `@mixin` usages — don't import mixin files.
- Replace `@mixin shadow-L1` → `box-shadow: var(--ds-shadow-L1)`.
- Replace `@mixin focus-ring-default-background` → inline the focus ring CSS from existing migrated components.
- Replace `@mixin visually-hidden` → inline the visually-hidden CSS.
- Replace `@mixin transparent-outline` → `outline: 2px solid transparent`.
- All colour values must use `var(--ds-*)` tokens. Never hardcode hex/rgb.
- Use `--ds-background-*` (not `--ds-bg-*`).

---

## 5. CSS Verification

After writing the CSS Module, diff it against the mercury-web source:

```bash
diff <(cat /path/to/mercury-web/.../styles.module.css) \
     <(cat src/design-system/DSComponentName/DSComponentName.module.css)
```

Every CSS property, value, selector, and nesting structure should match the source **except**:
- Inlined mixin content (replacing `@mixin X` with the actual CSS)
- Removed `@import` lines
- Token name normalization (`--ds-bg-*` → `--ds-background-*`)
- Removed `data-testid` or session-replay selectors

If you find a difference you can't explain, it's probably a bug. Fix it.

---

## 6. Gallery Registration (REQUIRED)

Every migrated component **must** be visible in the gallery. This is not optional.

### Step 1: Create demo file

Create `src/lib/component-registry/demos/ds-component-name-demos.tsx`:

```tsx
import DSComponentName from '@/design-system/DSComponentName/DSComponentName'

export function DSComponentNameDefaultDemo() {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      {/* Render all meaningful variants/states */}
    </div>
  )
}

// Export a map for multi-variant demos:
// export const dsComponentNameDemos = {
//   'Default': DSComponentNameDefaultDemo,
//   'States': DSComponentNameStatesDemo,
// }
```

Demo must:
- Import from `@/design-system/...` (the actual migrated component, NOT `@/components/ui/...`)
- Show all visual variants (sizes, styles, states)
- Show interactive states: default, hover (via `appearHovered`/`forceHover`), disabled, error, loading
- Use realistic placeholder content (not "Lorem ipsum")
- Label each group clearly

### Step 2: Register in registry

Add entry to `src/lib/component-registry/registry.ts`:

```tsx
{
  name: 'DSComponentName',
  category: 'ui',
  description: 'Brief description of the component.',
  usedIn: ['files that use this component'],
  variants: [
    {
      name: 'Default',
      description: 'Description of what this variant shows',
      props: {},
    },
  ],
  component: DSComponentNameDefaultDemo,
},
```

### Step 3: Update MIGRATION_INVENTORY.md

Add the component name to the "Already Migrated → Components" list in `docs/MIGRATION_INVENTORY.md`.

---

## 7. Formatting Rules

These are enforced by the linter and pre-commit hook. Match them in generated code:

- **No semicolons**
- **Single quotes** (double quotes only in JSX attributes)
- **Print width: 85** — wrap at 85 characters
- **No bracket spacing** — `{a, b}` not `{ a, b }`
- **Avoid arrow parens** — `x => x` not `(x) => x`
- **Type imports on separate lines** — `import type {Foo} from '...'`
- **Explicit curly braces** for all control flow
- **Prefix unused vars with `_`**
- CSS: always use `var()` for custom properties, nested selectors start with `&`

---

## 8. Verification Checklist

Run these before considering the migration complete:

### Build & lint

```bash
npm run build          # Must pass with no new errors
npm run lint           # No new warnings in migrated files
npm run lint:css       # Must pass clean (Stylelint)
```

### File diagnostics

Run LSP diagnostics on all new/changed `.tsx` and `.css` files. Zero errors.

### Visual check

1. Start the gallery: `npm run dev` → navigate to `http://localhost:5173/components/dscomponentname`
2. Confirm all variants render correctly
3. If mercury-web storybook is running (port 6006), visually compare side-by-side

### Source CSS diff

Diff the CSS Module against mercury-web source. All visual properties must match.

---

## 9. Common Pitfalls

| Pitfall | Fix |
|---------|-----|
| Using `@mixin` in CSS Modules | Inline the mixin content. Vite CSS Modules don't support PostCSS mixins without config |
| Importing from `@/components/ui/ds-*` in demos | Always import from `@/design-system/DS*/DS*.tsx` for migrated components |
| Using `--ds-bg-*` token names | Use `--ds-background-*` — the `bg` aliases were removed |
| Hardcoding `font-weight: 400` or `font-weight: bold` | Mercury uses non-standard weights (360, 380, 400, 480). Use exact values from `DSText/mixins.css` |
| Missing `displayName` | Always set `ComponentName.displayName = 'ComponentName'` |
| Copying tests/stories | Don't. Tests and stories are not migrated |
| Forgetting `React.forwardRef` | If the source uses it, keep it. Many consumers rely on ref forwarding |
| Using Tailwind classes for states | Define `:hover`, `:focus-visible`, `:disabled` in the CSS Module, never as Tailwind prefixes |
| `as any` or `@ts-ignore` | Never. Fix the type properly |
| Leaving `dataTestId` prop | Remove entirely — no test infrastructure here |
