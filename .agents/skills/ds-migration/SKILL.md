---
name: ds-migration
description: Migrate or update a design system component from mercury-web to mercury-vibe-design. Covers source analysis, stripping app-level concerns, dependency swaps, CSS Module creation, gallery registration, and verification.
---

# DS Component Migration

Migrate a component from `mercury-web/src/design-system/` into `mercury-vibe-design/src/design-system/`.

The goal is **visual and behavioural fidelity** with the production design system, minus app-level integrations that don't exist in this sandbox.

### When in doubt, check mercury-web

If you are unsure how a pattern works, how a utility is used, how a mixin is applied, or what the correct approach is — **read the mercury-web source first**. The source repo at `../mercury-web/` (sibling directory) is always available. Read the actual files. Don't guess, don't invent alternatives, don't simplify away patterns you don't understand. The mercury-web implementation is the source of truth for how things should work. Adapt it for this repo's constraints, but start from what actually exists.

### Learned Rules (from Phase 1 migration + quality sweep)

These rules were established through actual migration work and should be followed for all future migrations.

#### Component patterns

- **Use `DSUnstyledButton` instead of raw `<button>`** — any clickable non-link element in a DS component should use `@/design-system/DSButton/Subcomponents/DSUnstyledButton`. It handles `type ?? 'button'`, preventDefault, and forwardRef.
- **Use `createPortal` for overlay components** — DSToast uses `ToastContainerProvider` context + `createPortal`. The provider creates a container div on `document.body`, the component portals into it with inline fallback. Follow this pattern for any component that renders outside its DOM parent.
- **Use ramda for null checks** — `import {isNil} from 'ramda'` over `!= null` checks. It's installed as a real dependency with `@types/ramda`.
- **Use Map/Set module namespaces** — `import * as M from '@/utils/Map'`, `import * as S from '@/utils/Set'`, `import {safelyOr} from '@/utils/safely'`. These match mercury-web's functional collection style and eliminate inline helpers and `Object.entries` casts.

#### TypeScript

- **No `as` type assertions in design-system code** — every assertion encountered during Phase 1 was removable with proper typing. Techniques used:
  - `Partial<Record<WiderKeyType, V>>` instead of casting a lookup key
  - `ReadonlySet<string>.has()` instead of `(array as string[]).includes()`
  - Callback ref pattern (`setRef` helper + `useCallback`) instead of casting `Ref<Union>` to `Ref<SpecificElement>`
  - `.find(o => o.value === v)` then use `match.value` (already typed) instead of `v as T`
  - `Object.assign({standardProps}, {customProps})` instead of `{...props} as React.CSSProperties`
  - `for..in` loop instead of `Object.entries() as [K, V][]`
- **Safe `as` in low-level utils only** — `Set<unknown>` widening in `Set.has()` and `NonNullable<T>` in `safely()` are acceptable. These are read-only widenings in utility code, not in component code.
- **React 19 refs are writable** — `RefObject.current` is writable. No need for `MutableRefObject` casts. Use `'current' in ref` to narrow `Ref<T>` to `RefObject` in the else branch after a `typeof ref === 'function'` check.
- **`RefObject` is invariant** — `Ref<HTMLElement>` is NOT assignable to `Ref<HTMLButtonElement>` because `RefObject.current` is writable. When forwarding a union ref to specific element types, use a callback ref pattern.

#### CSS

- **Use PostCSS `@define-mixin` / `@mixin` syntax** — this repo has `postcss-import`, `postcss-mixins`, and `postcss-nesting` configured. Mixins are defined in `src/mixins.css` and imported in CSS modules via `@import '../../mixins.css'`.
- **Available mixins**: `@mixin visually-hidden`, `@mixin focus-ring-default-background`, `@mixin transparent-outline`. Use these instead of inlining the CSS.
- **Don't mixin custom variants** — if a focus ring uses a non-standard inner color (e.g. `--ds-background-error` instead of `--ds-background-default`), leave it inlined. Only use the mixin when it matches exactly.
- **CSS custom properties in React** — use `Object.assign({animationDuration: '...'}, {'--my-var': '...'})` for the `style` prop instead of `{...} as React.CSSProperties`.

#### Process

- **Gallery registration is not optional** — every migrated component needs a demo file, registry entry, and gallery visibility. It's part of the migration, not a follow-up.
- **All colour values use `var(--ds-*)` tokens** — never hardcode hex/rgb. Use `--ds-background-*` (not `--ds-bg-*`).
- **Treat all lint warnings as errors** — resolve warnings in files you touch, note pre-existing ones you didn't touch.
- **Build + lint + stylelint must all pass before done** — `yarn run build`, `yarn run lint`, `yarn run lint:css`. No exceptions.

---

## 0. Prerequisites Check

Before touching any code, verify that every DS dependency the source component imports has already been migrated.

1. Open the source component directory in mercury-web.
2. List every `import ... from '~/design-system/...'` in the `.tsx` files (excluding tests/stories).
3. Cross-reference against `docs/MIGRATION_INVENTORY.md` → "Already Migrated" section.
4. If a dependency is **missing**, either migrate it first or flag it as a blocker. Do not stub or mock missing DS dependencies.

Already-migrated shared helpers available for use:
- `DSText` — `@/design-system/DSText/DSText`
- `DSUnstyledButton` — `@/design-system/DSButton/Subcomponents/DSUnstyledButton` (use instead of raw `<button>`)
- `DSDefaultInputError` — `@/design-system/shared/DSDefaultInputError/DSDefaultInputError`
- `DSInputLabel` — `@/design-system/shared/DSInputLabel/DSInputLabel`
- `DSInputHelpText` — `@/design-system/shared/DSInputHelpText/DSInputHelpText`
- `DSInputPopoverError` — `@/design-system/shared/DSInputPopoverError/DSInputPopoverError`
- `DSVisualCheckbox` — `@/design-system/shared/DSVisualCheckbox/DSVisualCheckbox`
- `copyTextToClipboard` — `@/design-system/shared/utils/copyTextToClipboard`
- `highlightText` — `@/design-system/shared/utils/highlightText`
- `DSImageWithFallback` — `@/design-system/utils/DSImageWithFallback`
- `ScrollIntoView` — `@/design-system/utils/ScrollIntoView`
- `ToastContainerProvider` — `@/utils/ToastContainerProvider` (context + provider for portal-based overlays)
- `Map` utils — `@/utils/Map` (functional Map helpers: `fromRecord`, `mapEntries`, `entries`, etc.)
- `Set` utils — `@/utils/Set` (functional Set helpers: `create`, `has`, `intersection`, `union`, etc.)
- `safely` / `safelyOr` — `@/utils/safely` (null-safe function application)
- `DSTextArea` — `@/design-system/DSTextArea/DSTextArea` (multiline text input with auto-resize, progress bar)
- `DSSegmentedControl` — `@/design-system/DSSegmentedControl/DSSegmentedControl` (2-4 option segment buttons)
- `DSChip` — `@/design-system/DSChip/DSChip` (compact chip with active/inactive states, polymorphic)
- `DSBooleanChip` — `@/design-system/DSChip/Variants/DSBooleanChip/DSBooleanChip` (toggle chip, always button)
- `DSDropdownChip` — `@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip` (dropdown trigger with chevron/remove)
- `forwardRefForGenericComponent` — `@/utils/forwardRefForGenericComponent` (forwardRef wrapper for generic components)
- `shared/types` — `TDSContentWithPlacementSlot`, `TDSContentWithPlacement`, `TDSPlacement`, `isContentWithPlacement`, `TDSTextInputType` at `@/design-system/shared/types`
- `DSRadioGroup` — `@/design-system/DSRadioGroup/DSRadioGroup`
- `DSRadioButton` — `@/design-system/DSRadioGroup/DSRadioButton/DSRadioButton`
- `DSDropdown` — `@/design-system/DSDropdown/DSDropdown`
- `DSDropdownMenu` — `@/design-system/DSDropdown/DSDropdownMenu/DSDropdownMenu`
- `DSDropdownMenuButton` — `@/design-system/DSDropdown/DSDropdownMenuButton/DSDropdownMenuButton`
- `DSDropdownMenuItem` — `@/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem`
- `DSTextInput` — `@/design-system/DSTextInput/DSTextInput`
- `DSTextInputBase` — `@/design-system/DSTextInput/DSTextInputBase/DSTextInputBase`
- `DSTextInputCleave` — `@/design-system/DSTextInput/Variants/DSTextInputCleave/DSTextInputCleave`
- `DSTextInputDollar` — `@/design-system/DSTextInput/Variants/DSTextInputDollar/DSTextInputDollar`
- `DSTextInputMasked` — `@/design-system/DSTextInput/Variants/DSTextInputMasked/DSTextInputMasked`
- `MercuryCleave` — `@/design-system/DSTextInput/MercuryCleave/MercuryCleave`
- `DSModal` — `@/design-system/DSModal/DSModal` (Ariakit Dialog-based modal with overlay, focus trap, scroll locking)
- `DSModalDialog` — `@/design-system/DSModal/DSModalDialog/DSModalDialog` (confirmation/destructive dialog)
- `DSModalForm` — `@/design-system/DSModal/DSModalForm/DSModalForm` (form modal with title, subtitle, close icon)
- `DSModalSplitForm` — `@/design-system/DSModal/DSModalSplitForm/DSModalSplitForm` (two-tone background modal)
- `DSModalButtonContainer` — `@/design-system/DSModal/DSModalButtonContainer/DSModalButtonContainer` (button layout)
- `DSModalContext` — `@/design-system/DSModal/modalContext` (boolean context for z-index escalation inside modals)
- `DSTooltip` — `@/design-system/DSTooltip/DSTooltip`
- `DSTooltipHint` — `@/design-system/DSTooltip/DSTooltipHint/DSTooltipHint`
- `DSTooltipCopyable` — `@/design-system/DSTooltip/DSTooltipCopyable/DSTooltipCopyable`
- `DSTooltipCopyableBase` — `@/design-system/DSTooltip/DSTooltipCopyable/DSTooltipCopyableBase/DSTooltipCopyableBase`
- `DSSplitButton` — `@/design-system/DSSplitButton/DSSplitButton`
- `DSTagInput` — `@/design-system/DSTagInput/DSTagInput`
- `DSTagControlledInput` — `@/design-system/DSTagInput/DSTagControlledInput`
- `DSCheckboxGroup` — `@/design-system/DSCheckboxGroup/DSCheckboxGroup`
- `DSCheckboxGroupWithHeader` — `@/design-system/DSCheckboxGroup/Variants/DSCheckboxGroupWithHeader/DSCheckboxGroupWithHeader`
- `DSCombobox` — `@/design-system/DSCombobox/DSCombobox` (single-select, multi-select default + tags, search/filter)
- `DSFileUpload` — `@/design-system/DSFileUpload/DSFileUpload` (drag-drop, compact variant, upload states)
- `DSFileUploadAttachment` — `@/design-system/DSFileUpload/Subcomponents/DSFileUploadAttachment/DSFileUploadAttachment`
- `DSAccordion` — `@/design-system/DSAccordion/DSAccordion` (compound component with expand/collapse animation)
- `DSAccordionItem` — `@/design-system/DSAccordion/Subcomponents/DSAccordionItem/DSAccordionItem`
- `DSAccordionItemBody` — `@/design-system/DSAccordion/Subcomponents/DSAccordionItemBody/DSAccordionItemBody`
- `DSAccordionItemDefaultHeader` — `@/design-system/DSAccordion/Subcomponents/DSAccordionItemDefaultHeader/DSAccordionItemDefaultHeader`
- `DSAccordionItemCustomHeader` — `@/design-system/DSAccordion/Subcomponents/DSAccordionItemCustomHeader/DSAccordionItemCustomHeader`
- `DSBreadcrumbs` — `@/design-system/DSBreadcrumbs/DSBreadcrumbs` (nav breadcrumbs with link/button types, elision)
- `DSBulkActionIsland` — `@/design-system/DSBulkActionIsland/DSBulkActionIsland` (floating action bar for bulk selection)
- `DSCopyableText` — `@/design-system/DSCopyableText/DSCopyableText` (text/link with copy-to-clipboard button)
- `DSDateRangeSelector` — `@/design-system/DSDateRangeSelector/DSDateRangeSelector` (date picker with presets combobox + calendar)
- `DSCalendarMonthPicker` — `@/design-system/DSDateRangeSelector/Subcomponents/DSCalendarMonthPicker/DSCalendarMonthPicker`
- `DSEditableText` — `@/design-system/DSEditableText/DSEditableText` (inline editable text with tooltip)
- `DSPageHeader` — `@/design-system/DSPageHeader/DSPageHeader` (page header with title, badge, up to 2 action controls, editable title support)
- `DSPaymentCard` — `@/design-system/DSPaymentCard/DSPaymentCard` (payment card with local-state reveal/copy, CSS gradient backgrounds)
- `DSPaymentCardUI` — `@/design-system/DSPaymentCard/DSPaymentCardUI` (stateless card visual, forwardRef)
- `DSInlineTextInput` — `@/design-system/DSInlineTextInput/DSInlineTextInput` (inline text input with error popovers, prefix/suffix)
- `DSInlineTextInputBase` — `@/design-system/DSInlineTextInput/DSInlineTextInputBase/DSInlineTextInputBase` (base component for all inline input variants)
- `DSInlineTextInputCleave` — `@/design-system/DSInlineTextInput/Variants/DSInlineTextInputCleave/DSInlineTextInputCleave` (Cleave.js autoformatting)
- `DSInlineTextInputDollar` — `@/design-system/DSInlineTextInput/Variants/DSInlineTextInputDollar/DSInlineTextInputDollar` (US dollar formatting)
- `DSInlineTextInputPercentage` — `@/design-system/DSInlineTextInput/Variants/DSInlineTextInputPercentage/DSInlineTextInputPercentage` (percentage formatting)
- `DSPasswordInput` — `@/design-system/DSPasswordInput/DSPasswordInput` (password input with show/hide toggle)
- `DSInputValueVisibilityToggleButton` — `@/design-system/DSPasswordInput/Subcomponents/DSInputValueVisibilityToggleButton/DSInputValueVisibilityToggleButton`
- `DSTimezoneTooltip` — `@/design-system/DSTimezoneTooltip/DSTimezoneTooltip` (datetime with timezone tooltip table)
- `DSTimezoneTooltipTable` — `@/design-system/DSTimezoneTooltip/Subcomponents/DSTimezoneTooltipTable/DSTimezoneTooltipTable`
- `DSTable` — `@/design-system/DSTable` (compound data table with TanStack React Table, sorting, selection, loading states)
- `DSTableHead` — `@/design-system/DSTable/Subcomponents/DSTableHead` (table header with sortable + checkbox head cells)
- `DSTableBody` — `@/design-system/DSTable/Subcomponents/DSTableBody` (table body with row rendering)
- `DSTableRow` — `@/design-system/DSTable/Subcomponents/DSTableRow` (table row with hover context, selectable, clickable)
- `DSTableCell` — `@/design-system/DSTable/Subcomponents/DSTableCell` (typed cell with 13 variants: Text, Name, Amount, Date, Badge, Link, Button, AvatarText, IconText, Checkbox, Custom, Loading, Empty)
- `DSTableDetailPanel` — `@/design-system/DSTable/Subcomponents/DSTableDetailPanel` (expandable detail panel with header)
- `DSTableStatusOverlay` — `@/design-system/DSTable/Subcomponents/DSTableStatusOverlay` (loading/empty/error overlays)
- `DSTableToolbar` — `@/design-system/DSTable/Subcomponents/DSTableToolbar` (toolbar with quick filters, filter menu, chip dropdowns)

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
- **CSS mixins**: mercury-web uses `@define-mixin` / `@mixin` via `postcss-mixins`. This repo has `postcss-mixins` configured — use `@import '../../mixins.css'` and `@mixin name;` syntax directly in CSS Modules.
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
| `import classnames from 'classnames'` | `import classnames from 'classnames'` | **Keep as-is** in DS code for mercury-web parity. App-level code may use `cn` from `@/lib/utils` |
| `import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'` | `import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'` | **Keep as-is** in DS code. The `Icon` wrapper (`@/components/ui/icon`) adds a 24×24 container that distorts sizing in compact DS contexts. The `Icon` wrapper is for app-level code only |
| `import {faX} from '~/icons'` or `'@fortawesome/...'` | `import {faX} from '@/icons'` | All icons come from the project registry. If the icon isn't in `@/icons`, add it to `src/icons/generate-icons.cjs` and regenerate |
| `import DSText from '~/design-system/DSText'` | `import DSText from '@/design-system/DSText/DSText'` | Direct file import |
| `import styles from './styles.module.css'` | `import styles from './DSComponentName.module.css'` | Rename file to match component name |
| `import {something} from '~/design-system/tokens/...'` | Check if token exists in `src/index.css` as a CSS variable | Most tokens are CSS vars, not TS imports |
| `@import '~/design-system/tokens/shadows/mixins.css'` + `@mixin shadow-L1` | Use `box-shadow: var(--ds-shadow-L1)` directly | Shadow tokens are CSS vars in this repo |
| `@import '~/styles/mixins.css'` + `@mixin focus-ring-*` / `@mixin visually-hidden` / `@mixin transparent-outline` | `@import '../../mixins.css';` then `@mixin focus-ring-default-background;` etc. | PostCSS mixins are configured — use them directly |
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
import classnames from 'classnames'
import * as React from 'react'
import styles from './DSComponentName.module.css'

// ... types ...

// ... component (use React.forwardRef when source does) ...

DSComponentName.displayName = 'DSComponentName'

export default DSComponentName
```

### CSS Module conventions

- **Copy the source `styles.module.css` as closely as possible.** Rename to `DSComponentName.module.css`.
- **Use `@mixin` syntax** — add `@import '../../mixins.css';` at the top, then use `@mixin visually-hidden;`, `@mixin focus-ring-default-background;`, `@mixin transparent-outline;` inline. Available mixins are defined in `src/mixins.css`.
- Replace `@mixin shadow-L1` → `box-shadow: var(--ds-shadow-L1)`.
- Only use a mixin when it matches exactly — if the source uses a custom variant (e.g. focus ring with `--ds-background-error` inner color), keep it inlined.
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
yarn run build          # Must pass with no new errors
yarn run lint           # No new warnings in migrated files
yarn run lint:css       # Must pass clean (Stylelint)
```

### File diagnostics

Run LSP diagnostics on all new/changed `.tsx` and `.css` files. Zero errors.

### Visual check

1. Start the gallery: `yarn run dev` → navigate to `http://localhost:5173/components/dscomponentname`
2. Confirm all variants render correctly
3. If mercury-web storybook is running (port 6006), visually compare side-by-side

### Source CSS diff

Diff the CSS Module against mercury-web source. All visual properties must match.

---

## 9. Common Pitfalls

| Pitfall | Fix |
|---------|-----|
| Inlining focus-ring / visually-hidden CSS | Use `@import '../../mixins.css'` + `@mixin focus-ring-default-background;` etc. PostCSS mixins are configured |
| Importing from `@/components/ui/*` in demos | Always import from `@/design-system/DS*/DS*.tsx` for migrated components |
| Using `--ds-bg-*` token names | Use `--ds-background-*` — the `bg` aliases were removed |
| Hardcoding `font-weight: 400` or `font-weight: bold` | Mercury uses non-standard weights (360, 380, 400, 480). Use exact values from `DSText/mixins.css` |
| Missing `displayName` | Always set `ComponentName.displayName = 'ComponentName'` |
| Copying tests/stories | Don't. Tests and stories are not migrated |
| Forgetting `React.forwardRef` | If the source uses it, keep it. Many consumers rely on ref forwarding |
| Using Tailwind classes for states | Define `:hover`, `:focus-visible`, `:disabled` in the CSS Module, never as Tailwind prefixes |
| `as any` or `@ts-ignore` | Never. Fix the type properly |
| `as` type assertions in DS code | Remove. Use `Partial<Record>`, callback refs, `.find().value`, `ReadonlySet<string>`, `Object.assign` for CSS custom props |
| Using raw `<button>` elements | Use `DSUnstyledButton` from `@/design-system/DSButton/Subcomponents/DSUnstyledButton` |
| Using `!= null` for null checks | Use `isNil` from ramda: `import {isNil} from 'ramda'` |
| Inline Map/Set helpers | Use `import * as M from '@/utils/Map'`, `import * as S from '@/utils/Set'`, `import {safelyOr} from '@/utils/safely'` |
| `Object.entries(obj) as [K, V][]` | Use `M.fromRecord(obj)` or a `for..in` loop |
| `{...cssCustomProps} as React.CSSProperties` | Use `Object.assign({standardProps}, {'--custom-var': val})` |
| Leaving `dataTestId` prop | Remove entirely — no test infrastructure here |
| `cloneNode` from `~/pages/utils` | Use native `element.cloneNode(true)`. Do NOT create elements from scratch and copy computed styles — you lose CSS module classes and get wrong measurements |
| `text-input-iOS-font-size` mixin | Uses `.isIOSBrowser` runtime body class that doesn't exist in the prototype. Replace with `font-size: max(1em, 16px)` or drop entirely. Affects DSTextArea, DSTextInput, and any input component |
