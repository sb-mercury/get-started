# Design System Migration Plan

> Snapshot taken Feb 20, 2026. Source: `mercury-web/src/design-system/`
> Target: `mercury-vibe-design/src/design-system/`

## Progress at a Glance

| | Done | Remaining | Skipped | Total |
|---|---|---|---|---|
| Components | 57 | 2 | — | 59 |
| Shared helpers | 8 | — | 2 | 10 |
| Token sets | 7 | — | — | 7 |
| Utils | 6 | — | — | 6 |

---

## Already Migrated

### Components (48)

DSAvatar, DSBadge, DSBanner, DSButton, DSButtonGroup, DSCard,
DSCheckbox, DSChip (DSBooleanChip, DSDropdownChip),
DSDropdown (DSDropdownMenu, DSDropdownMenuButton, DSDropdownMenuItem),
DSExpandable, DSIconList, DSKeyboardKey, DSLink, DSLoadingIndicator
(DSLoadingDots, DSLoadingSpinner, DSLoadingProgress), DSLoadingSkeleton,
DSMercuryLogo, DSModal (DSModalDialog, DSModalForm, DSModalSplitForm,
DSModalButtonContainer), DSMoneyAmount, DSPageHeader, DSPaymentCard
(DSPaymentCardUI), DSPaymentCardIcon, DSRadioGroup (DSRadioButton),
DSSegmentedControl, DSSelect, DSTabBar, DSTable (DSTableHead,
DSTableHeadCell, DSTableBody, DSTableRow, DSTableCell,
DSTableDetailPanel, DSTableStatusOverlay, DSTableToolbar,
DSTableToolbarQuickFilter, DSTableToolbarFilterMenu,
DSTableToolbarChipDropdown), DSTag, DSText, DSTextArea,
DSTextInput (DSTextInputBase, DSTextInputCleave, DSTextInputDollar,
DSTextInputMasked, MercuryCleave), DSToast, DSToggleSwitch,
DSTooltip (DSTooltipHint, DSTooltipCopyable, DSTooltipCopyableBase),
DSAccordion (DSAccordionItem, DSAccordionItemBody,
DSAccordionItemDefaultHeader, DSAccordionItemCustomHeader),
DSBreadcrumbs, DSBulkActionIsland, DSCopyableText,
DSDateRangeSelector (DSCalendarMonthPicker), DSEditableText,
DSInlineTextInput (DSInlineTextInputBase, DSInlineTextInputCleave,
DSInlineTextInputDollar, DSInlineTextInputPercentage),
DSPasswordInput (DSInputValueVisibilityToggleButton),
DSTimezoneTooltip (DSTimezoneTooltipTable)

### Shared Helpers (8)

| Helper | Location |
|--------|----------|
| DSDefaultInputError | `src/design-system/shared/DSDefaultInputError/` |
| DSInputLabel | `src/design-system/shared/DSInputLabel/` |
| DSInputHelpText | `src/design-system/shared/DSInputHelpText/` |
| DSInputPopoverError | `src/design-system/shared/DSInputPopoverError/` |
| DSVisualCheckbox | `src/design-system/shared/DSVisualCheckbox/` |
| shared/types | `src/design-system/shared/types.ts` |
| utils/copyTextToClipboard | `src/design-system/shared/utils/copyTextToClipboard/` |
| utils/highlightText | `src/design-system/shared/utils/highlightText/` |

### Tokens (7 — all done)

| Token Set | Location in this repo |
|-----------|----------------------|
| colors | `src/design-system/tokens/colors/` (TS) + `src/index.css` (CSS vars) |
| borderRadius | `src/index.css` (`--ds-border-radius-*`) |
| fonts | `src/index.css` (`--ds-font-family-*`) + `src/typography.css` + `DSText/mixins.css` |
| spacing | `src/index.css` (`--space-*`) + `src/design-system/tokens/spacing/index.ts` (base + semantic) |
| shadows | `src/index.css` (`--ds-shadow-L1/L2/L3/L4`) |
| mediaQueries | `src/design-system/tokens/mediaQueries/index.ts` |
| loading | `src/design-system/tokens/loading/mixins.css` |

### Utils (6)

| Util | Location |
|------|----------|
| DSImageWithFallback | `src/design-system/utils/DSImageWithFallback/` |
| ScrollIntoView | `src/design-system/utils/ScrollIntoView/` |
| Map | `src/utils/Map/` |
| Set | `src/utils/Set/` |
| safely | `src/utils/safely.ts` |
| ToastContainerProvider | `src/utils/ToastContainerProvider/` |

---

## Skipped

| Item | Why |
|------|-----|
| `deprecated/DSRadioGroupDeprecated` | Already deprecated upstream |
| `WIP/` (DSChipBeta, DSComboboxBeta, DSOptionBeta, DSRadioGroupBeta) | Unstable / not in production |
| `shared/form-utilities` | ProvideForm/MercuryForm wrappers — app-level integration, excluded by migration rules |
| `shared/test-utilities` | Contains only a test JPEG for storybook, no code |

---

## Infrastructure Additions

| Item | Location | Notes |
|------|----------|-------|
| Z-index tokens | `src/index.css` (`--ds-z-index-*`) | dropdown 50, sticky 40, overlay 100, modal 200, tooltip 300, toast 1000 |
| useMediaQuery hooks | `src/hooks/useMediaQuery.ts` | `useMediaQuery`, `useIsPortraitPhoneOrThinner`, `useIsLandscapePhoneOrThinner`, `useIsTabletOrWider`, `useIsTabletOrThinner`, `usePrefersReducedMotion`, `useIsPortraitOrientation` |
| eslint-plugin-react-hooks pinned to 6.1.0 | `package.json` | Matches mercury-web. v7 adds `set-state-in-effect` rule that flags the controlled-value-sync-via-effect pattern used throughout mercury-web input components. Do not upgrade. |

## Known TODOs

- ~~**DSInputPopoverError z-index**~~: Resolved in Step 4a. Now reads
  `DSModalContext` and escalates to `--ds-z-index-tooltip` inside modals.

- ~~**Missing icons for future phases**~~: `faFileUploadLight` already
  added to `src/icons/index.ts`. No remaining icon gaps.

---

## Per-Step Documentation Updates (REQUIRED)

Every step that replaces an old component or migrates a new one **must**
also update documentation so consumers know what to use. Treat these as
part of the step — not a follow-up.

There are two audiences: **AI agents** (Cursor rules, OpenCode skills)
and **humans** (docs/, README, designer guide, gallery pages). Both
must stay accurate.

### AI-facing docs

1. **Cursor rules** (`.cursor/rules/`)
   - `component-development.mdc` — "Reference Components" section
     currently points to old prototype files (`ds-button.tsx`,
     `ds-text-input.tsx`, `chip.tsx`, `ds-table.tsx`). Update each
     path as the old file is deleted.
   - `figma.mdc` — "Available DS Components" list (Step 1 in the
     workflow). Add newly migrated components, remove old names.
   - `icons.mdc` — If the migrated component changes icon import
     patterns, update examples.

2. **OpenCode skill** (`.agents/skills/ds-migration/SKILL.md`)
   - "Already-migrated shared helpers available for use" list — add
     newly migrated components so future migrations know what's
     available.
   - "Common Pitfalls" table — add any gotchas discovered during
     the step.

3. **Cursor commands** (`.cursor/commands/figma-implementation.md`)
   - If the command references old component names, update.

### Human-facing docs

4. **Component registry** (`src/lib/component-registry/registry.ts`)
   - Remove or deprecate the old component entry.
   - Ensure the DS replacement has a registry entry with demos.

5. **Demo files** (`src/lib/component-registry/demos/`)
   - Update demos that import old components to use DS versions.
   - Remove demo files for deleted old components.

6. **Gallery pages** (`/components`, `/colors`, etc.)
   - Ensure the DS component is visible in the `/components` gallery.
   - Remove any gallery references to the deleted old component.

7. **Designer Guide** (`docs/DESIGNER_GUIDE.md`)
   - "What You Can Safely Edit" table — if component paths change,
     update.
   - "Common Tasks" section — update code examples if they reference
     old components.

8. **README.md**
   - If the component is mentioned in feature lists or examples,
     update to reflect the DS version.

9. **This plan** (`docs/MIGRATION_PLAN.md`)
   - Mark the step as complete with date.
   - Move component to "Already Migrated" if newly migrated.

---

## Migration Order

### ~~Phase 0 — Foundations~~ COMPLETE

All tokens, shared helpers, and utils have been migrated. See
"Already Migrated" above for the full list.

---

### ~~Phase 1 — Low Complexity, High Usage~~ COMPLETE

Small components (<750 LOC), minimal DS dependencies, heavily imported
across mercury-web. Best effort-to-value ratio.

| # | Component | LOC | Files | Imports | DS Deps | Status |
|---|-----------|-----|-------|---------|---------|--------|
| 1 | DSBanner | 297 | 5 | 401 | DSText | **Done** |
| 2 | DSCard | 542 | 5 | 309 | DSText, tokens | **Done** |
| 3 | DSButtonGroup | 121 | 3 | 86 | _(none)_ | **Done** |
| 4 | DSLoadingIndicator | 497 | 10 | 168 | DSText | **Done** |
| 5 | DSLoadingSkeleton | 210 | 4 | 150 | DSText | **Done** |
| 6 | DSExpandable | 687 | 5 | 62 | DSButton, DSText | **Done** |
| 7 | DSTag | 680 | 5 | 59 | DSText | **Done** |
| 8 | DSMercuryLogo | 145 | 4 | 56 | _(none)_ | **Done** |
| 9 | DSToggleSwitch | 669 | 7 | 55 | DSText | **Done** |
| 10 | DSTabBar | 709 | 5 | 48 | DSText | **Done** |
| 11 | DSIconList | 290 | 6 | 40 | DSText, tokens | **Done** |
| 12 | DSToast | 718 | 6 | 33 | DSText | **Done** |
| 13 | DSKeyboardKey | 470 | 6 | 11 | DSText | **Done** |

---

### ~~Step 1 — Replace Old Prototype Components with Migrated DS~~ COMPLETE

These `src/components/ui/` files already have DS equivalents in
`src/design-system/`. No new migration needed — swap imports across
pages and core files, update props, delete the old file.

#### Step 1a — ~~Replace `badge` → `DSBadge`~~ ✅ DONE

Completed: Swapped 13 consumer files from old `Badge` to `DSBadge`,
deleted `src/components/ui/badge.tsx`. Key prop changes: `type` →
`badgeType`, children → `label` (required string), `hasIcon`/`icon`
ReactNode → `icon={{definition}}`, `type="pro"` → `badgeType="pearl"`.

#### Step 1b — ~~Replace `ds-button` → `DSButton`~~ ✅ DONE

Completed: Swapped ~22 consumer files from old `DSButton`
(flat props: `variant`, `size`, `leadingIcon`, `trailingIcon`,
`iconOnly`, `asChild`) to new DS `DSButton` (nested `variant`
object: `{style, size, icon?: {icon, side}}`). Custom SVG icons
in several files replaced with FontAwesome equivalents (faSliders,
faLayerGroup, faArrowDownArrowUp, faCircle, faEllipsis, faReceipt,
faPaperclip). Deleted `src/components/ui/ds-button.tsx`.
- **Doc update (AI)**: In `component-development.mdc`, replace
  "canonical example" from `src/components/ui/ds-button.tsx` →
  `src/design-system/DSButton/DSButton.tsx`. Same for "Reference
  Components" list. Update `figma.mdc` DSButton entry.
- **Doc update (human)**: Update button demos in registry. If
  DESIGNER_GUIDE.md references old button patterns, update.

#### Step 1c — ~~Replace `card` → `DSCard`~~ ✅ DONE

Completed: All consumers already migrated to DSCard in prior session.
Deleted `src/components/ui/card.tsx`.

#### Step 1d — ~~Replace remaining low-count components~~ ✅ DONE

Completed: Swapped all 7 old files to DS equivalents:
- `ds-avatar.tsx` (6 consumers) → `DSAvatar`: dropped `type` prop,
  `src` → `avatarSrc`, `DSAvatarSize` → `AvatarSize`
- `ds-tab-bar.tsx` (3 consumers) → `DSTabBar`: `tabs` array →
  `orderedHumanChoices` Record, `value` → `selected`,
  `onChange` → `onSelect`, badge support dropped
- `ds-money-amount.tsx` (4+ consumers) → `DSMoneyAmount`: `amount` →
  `dollars`, `tone="auto"` → `makePositiveGreen`
- `ds-checkbox.tsx` (2+ consumers) → `DSCheckbox`: `labelStyle` removed,
  `label` string → `label={{content}}` object, `indeterminate` →
  `checked="indeterminate"`, `sublabel` → `label.subLabel`
- `ds-link.tsx` (2 consumers) → `DSLink`: `label` → children,
  `icon`/`iconPosition` → `icon={{definition, position}}`
- `toggle-switch.tsx` (1 consumer) → `DSToggleSwitch`: `ToggleSwitch` →
  `DSToggleSwitch`, added required `label` + `hideLabel`
- `toast.tsx` (2 consumers) → `DSToast` + new `ToastContext`:
  created `src/context/ToastContext.tsx` wrapping `ToastContainerProvider`
  with context-based state (replaces Redux pattern from mercury-web).
  `ToastProvider`/`useToast` re-exported from context.

Also updated old table components (ds-table, filter-menu, grouped-table)
that imported deleted checkbox/money-amount files. Deleted all 8 old
files (7 components + card.tsx).

**Step 1 total: ~4 sessions, 0 new migrations, 11 old files deleted.** ✅ COMPLETE

---

### Step 2 — Migrate Simple Phase 2 Components (No New Dependencies)

#### Step 2a — ~~Migrate `DSTextArea`~~ ✅ DONE

Completed: Migrated DSTextArea from mercury-web. Stripped ForForm
variant, dataTestIds, session-replay-mask. Replaced generateUniqueId
with React.useId(), cloneNode with native cloneNode(true). Added
gallery demo (8 variants) and registry entry. Updated ds-migration
skill and figma.mdc.

#### Step 2b — ~~Migrate `DSSegmentedControl`~~ ✅ DONE

Completed: Migrated DSSegmentedControl from mercury-web. Stripped
analyticsEvent, useAnalytics, notifyErrorService, safely, dataTestIds,
ForForm variant. Added gallery demo (4 variants) and registry entry.

#### Step 2c — ~~Migrate `DSChip`~~ ✅ DONE

Completed: Migrated DSChip + DSBooleanChip + DSDropdownChip from
mercury-web. Stripped dataTestIds. Added forwardRefForGenericComponent
util. Added gallery demo (4 variants) and registry entry. Old
`chip.tsx` kept for now — consumers still reference it; swap deferred
to a follow-up.

**Step 2 total: ~2 sessions, 3 migrations. Old chip.tsx swap pending.**

---

### ~~Step 3 — Migrate Input Layer~~ COMPLETE

#### Step 3a — ~~Migrate `DSRadioGroup`~~ ✅ DONE

Completed: Migrated DSRadioGroup + DSRadioButton from mercury-web.
Ariakit-based compound component. Added shared content-placement
types. Replaced old prototype, updated 2 consumers (amount-filter-dropdown,
filter-menu) and demos. Deleted old ds-radio-group.tsx and CSS.

#### Step 3b — ~~Migrate `DSDropdown`~~ ✅ DONE

Completed: Migrated DSDropdown + 3 subcomponents (DSDropdownMenu,
DSDropdownMenuButton, DSDropdownMenuItem) from mercury-web.
Ariakit-based. Added gallery demos. Consumer swap deferred — old
dropdown-menu.tsx kept for table/combobox/split-button consumers
that will be migrated in later steps.

#### Step 3c — ~~Migrate `DSTextInput`~~ ✅ DONE

Completed: Migrated DSTextInput + DSTextInputBase (class→functional
conversion) + 3 variants (Cleave, Dollar, Masked) + MercuryCleave
wrapper. Added cleave.js and react-text-mask-hoc deps. DSTooltip NOT
needed (only used in mercury-web stories). Deleted old
ds-text-input.tsx prototype. Added gallery demos.

**Step 3 total: ~3-4 sessions, 3 migrations, 3 old files deleted.** ✅ COMPLETE

---

### Step 4 — Migrate Modal + Tooltip Chain

These two have a hard dependency: DSTooltip imports DSModalContext.

#### Step 4a — ~~Migrate `DSModal`~~ ✅ DONE

Completed: Migrated DSModal + 3 variants (DSModalDialog, DSModalForm,
DSModalSplitForm) + DSModalButtonContainer + DSModalContext from
mercury-web. Uses Ariakit Dialog instead of react-modal. Stripped
analyticsEvent, ProvideForm, FormCancelButton/FormSubmissionButton,
GlobalErrorDisplay, dataTestIds, safely(). DSModalDialog uses DSButton
directly with Promise-based confirm and internal loading state.
Updated DSInputPopoverError to consume DSModalContext for z-index
escalation. Added postcss-custom-media + @csstools/postcss-global-data
for global CSS media query tokens (src/media.css). Added gallery demos
and registry entry.

#### Step 4b — ~~Migrate `DSTooltip`~~ ✅ DONE

Completed: Migrated DSTooltip + DSTooltipHint + DSTooltipCopyable +
DSTooltipCopyableBase from mercury-web. Direct Ariakit port (same
library). Stripped analyticsEvent, dataTestIds, safely(). DSTooltipCopyable
uses DSUnstyledButton instead of DSLinkTextDiv. Skipped deprecated
DSTooltipHintWithLabel. Added gallery demos and registry entry.

**Step 4 total: ~3-4 sessions, 2 migrations.** ✅ COMPLETE

---

### Step 5 — Migrate Complex Phase 2 Components

All blocked by Step 4 (need DSTooltip and/or DSModal).

#### Step 5a — Migrate `DSCheckboxGroup` (~1 session) ✅ COMPLETE

- **Source**: 2,068 LOC, 13 files (2 variants: ForForm — skip, WithHeader)
- **DS Deps**: DSCheckbox, DSText, **DSTooltip**, shared
- **Migrated**: DSCheckboxGroup + DSCheckboxGroupWithHeader variant
- **Registry + demo added**

#### Step 5b — Migrate `DSFileUpload` (~1-2 sessions) ✅ COMPLETE

- **Source**: 3,481 LOC, 16 files (1 subcomponent, 2 variants)
- **DS Deps**: DSBadge, DSButton, DSModal, DSTag, DSText, DSTooltip, shared, tokens
- **Migrated**: DSFileUpload + DSFileUploadAttachment (simplified: native drag-drop, no PDF preview)
- **Skipped**: DSImmediateFileUpload variant, react-dropzone dependency
- **Registry + demo added**

#### Step 5c — Migrate `DSCombobox` (~2-3 sessions) ✅ COMPLETE

- **Source**: 4,969 LOC, 22 files. **Largest component in the DS.**
- **Migrated**: DSCombobox (single-select, multi-select default + tags, search/filter, keyboard nav, grouped options)
- **Skipped**: Mobile modal variant, portal attachment, ForForm variant
- **Consumer swap**: Old `ds-combobox.tsx` replaced with compatibility shim (8 imports preserved)
- **Registry demos**: Using existing form-demos.tsx via compatibility shim

**Step 5 total: ~4-6 sessions, 3 migrations, 1 old file replaced.** ✅ COMPLETE

---

### Step 6 — Phase 3: As-Needed Components

Useful but not on the critical path. Migrate individually when needed
by a page or feature. Each is ~1 session unless noted.

| # | Component | LOC | DS Deps (unmigrated) | Notes |
|---|-----------|-----|---------------------|-------|
| 1 | **DSTagInput** | 2,149 | _(none)_ | ✅ **DONE** — Migrated as prereq for DSCombobox |
| 2 | **DSSplitButton** | 1,000 | **DSDropdown** (Step 3b) | ✅ **DONE** — Migrated, old `ds-split-button.tsx` replaced |
| 3 | **DSAccordion** | 1,886 | _(none)_ | ✅ **DONE** — Compound component with context, numbered/icon/custom headers, expand animation |
| 4 | **DSBreadcrumbs** | 601 | _(none)_ | ✅ **DONE** — Simplified: plain href instead of LocationDescriptor, no react-router |
| 5 | **DSBulkActionIsland** | 503 | _(none)_ | ✅ **DONE** — Stripped analyticsEvent, inlined pluralize |
| 6 | **DSCopyableText** | 613 | **DSTooltip** (Step 4b) | ✅ **DONE** — Replaced DSExternalLink with plain `<a>`, stripped analytics |
| 7 | **DSDateRangeSelector** | 3,609 | **DSCombobox** (Step 5c), **DSTextInput** (Step 3c) | ✅ **DONE** — Major rewrite: removed ProvideForm/Day/Month/parsimmon, uses date-fns + plain TDay objects |
| 8 | **DSEditableText** | 977 | **DSTooltip** (Step 4b) | ✅ **DONE** — Replaced useSyncState with useRef, generateUniqueId with useId |
| 9 | **DSInlineTextInput** | 1,798 | **DSTextInput** (Step 3c) | ✅ **DONE** — Base + Cleave/Dollar/Percentage variants. Stripped ForForm, dataTestIds, generateUniqueId → useId(), iOS font mixin |
| 10 | **DSPasswordInput** | 1,007 | **DSTextInput** (Step 3c), **DSTooltip** (Step 4b) | ✅ **DONE** — Visibility toggle with DSTooltip. Stripped ForForm, session-replay, analyticsEvent |
| 11 | **DSTimezoneTooltip** | 1,472 | **DSTooltip** (Step 4b) | ✅ **DONE** — Uses DSTooltip directly. Stripped dataTestId, ramda, inlined getDeviceTimezone/toSentenceCase/newDate |
| 12 | **DSPageHeader** | 305 | DSEditableText (#8), DSSplitButton (#2) | ✅ **DONE** — 1:1 port, OmitStrict→Omit. Replaced headers in 7 pages (Cards, Recipients, Payments, AccountDetail, Transactions, Invoicing, Insights). |

**Doc update per component**: Same checklist as above — registry +
demo, `ds-migration` skill, `figma.mdc`, remove old file's registry
entry if one existed. For DSSplitButton (#2), also update
`component-development.mdc` if referenced.

---

### Step 7 — Phase 4: High Complexity

Migrate last. Most depend on nearly the entire DS.

#### Step 7a — ~~Migrate `DSTable`~~ ✅ DONE

- **Source**: 14,437 LOC, 96 files. **Largest component by far.**
- **Migrated**: DSTable compound component with TanStack React Table.
  Subcomponents: DSTableHead (DSTableHeadCell, DSTableHeadCellSortable,
  DSTableHeadCellCheckbox), DSTableBody, DSTableRow (hover context,
  selectable, clickable), DSTableCell (13 typed variants: Text, Name,
  Amount, Date, Badge, Link, Button, AvatarText, IconText, Checkbox,
  Custom, Loading, Empty), DSTableDetailPanel (with header),
  DSTableStatusOverlay (loading/empty/error), DSTableToolbar
  (DSTableToolbarQuickFilter, DSTableToolbarFilterMenu,
  DSTableToolbarChipDropdown).
- **Consumer pages migrated (7)**: AccountDetail, Recipients,
  TaxesFiling, BillPay, Invoicing, Cards, Transactions.
- **Old files deleted**: `ds-table.tsx`, `ds-table-detail-panel.tsx`,
  `ds-toolbar.tsx`. Old toolbar files (ds-table-toolbar.tsx,
  filter-menu.tsx, sort-button.tsx, etc.) still exist -- used by
  Transactions toolbar which uses its own custom toolbar pattern.

#### Step 7b-7h — Remaining Phase 4 (each ~1-2 sessions)

| # | Component | LOC | Key DS Deps |
|---|-----------|-----|-------------|
| b | **DSAccountSelector** | 3,440 | DSModal, DSTooltip | ✅ **DONE** — Simplified API (value + onAccountSelected vs ProvideForm). Ariakit Select. Bank avatar with DSAvatar. Link/Remove account options. |
| c | **DSPaymentCard** | 4,844 | DSTooltip | ✅ **DONE** — Local-state rewrite (~300 LOC vs 4,844). CSS gradients instead of PNGs. Reveal/copy via useState, no Redux. Replaced hand-rolled card in Cards.tsx. |
| d | **DSFoyer** | 2,233 | DSDropdown | ✅ **DONE** — DSFoyerCard + DSFoyerCardButtonContainer + DSFoyerBackground. Removed WebGL gradient (CSS-only background). Simplified NavigationMenu to DSDropdown composition. |
| e | **DSPhoneInput** | 2,449 | DSTextInput, DSTooltip | ✅ **DONE** — Full country picker with libphonenumber-js + country-flag-icons. Inlined country data via Intl.DisplayNames. Stripped analyticsEvent, ForForm. |
| f | **DSAddressInput** | 1,196 | DSCombobox | ✅ **DONE** — Replaced Google Maps API with mock address suggestions via DSCombobox. Client-side filtering over sample addresses. |
| g | **DSConsolidateToDropdown** | 579 | DSDropdown | ✅ **DONE** — ResizeObserver-based overflow consolidation into DSDropdown "More" menu. |
| h | **DSSubNav** | 668 | DSCheckboxGroup, DSSelect | ✅ **DONE** — Generic typed nav with DSSubNavItem. NavLink-based routing. Preserved disabled link accessibility pattern. |

**Doc update per component**: Same checklist — registry + demo,
`ds-migration` skill, `figma.mdc`. Remove old entries if applicable.

---

## Old Prototype Component Inventory

These `src/components/ui/` files are independent implementations
(not wrappers) that will be deleted as their DS replacements land.

| Old file | LOC | Imports | Replacement | Blocked by |
|----------|-----|---------|-------------|-----------|
| `icon.tsx` | — | 41 | _(keep — app-level wrapper)_ | — |
| ~~`ds-button.tsx`~~ | 173 | 25 | DSButton | ~~Step 1b~~ ✅ |
| ~~`dropdown-menu.tsx`~~ | 229 | 15 | Ariakit Menu | ~~Cleanup~~ ✅ |
| ~~`badge.tsx`~~ | ~100 | 13 | DSBadge | ~~Step 1a~~ ✅ |
| ~~`ds-table.tsx`~~ | 1,311 | 9 | DSTable | ~~Step 7a~~ ✅ |
| ~~`ds-combobox.tsx`~~ | 285 | 8 | DSCombobox | ~~Step 5c~~ ✅ |
| ~~`card.tsx`~~ | ~100 | 8 | DSCard | ~~Step 1c~~ ✅ |
| ~~`chip.tsx`~~ | ~200 | 7 | DSChip | ~~Step 2c~~ ✅ |
| ~~`ds-avatar.tsx`~~ | 352 | 6 | DSAvatar | ~~Step 1d~~ ✅ |
| ~~`ds-split-button.tsx`~~ | ~150 | 4 | DSSplitButton | ~~Step 6 #2~~ ✅ |
| ~~`ds-money-amount.tsx`~~ | ~100 | 4 | DSMoneyAmount | ~~Step 1d~~ ✅ |
| `inline-combobox.tsx` | ~100 | 4 | DSTable sub | Step 7a |
| ~~`ds-tab-bar.tsx`~~ | ~100 | 3 | DSTabBar | ~~Step 1d~~ ✅ |
| ~~`toast.tsx`~~ | ~50 | 2 | DSToast | ~~Step 1d~~ ✅ |
| ~~`ds-radio-group.tsx`~~ | 234 | 2 | DSRadioGroup | ~~Step 3a~~ ✅ |
| ~~`ds-checkbox.tsx`~~ | 202 | 2 | DSCheckbox | ~~Step 1d~~ ✅ |
| ~~`ds-link.tsx`~~ | ~50 | 2 | DSLink | ~~Step 1d~~ ✅ |
| ~~`ds-text-input.tsx`~~ | ~100 | 1 | DSTextInput | ~~Step 3c~~ ✅ |
| ~~`toggle-switch.tsx`~~ | ~80 | 1 | DSToggleSwitch | ~~Step 1d~~ ✅ |
| ~~`dialog.tsx`~~ | ~80 | 2 | DSModal | ~~Step 4a~~ ✅ |
| `filter-menu.tsx` | 1,544 | 2 | DSTable sub | Step 7a |
| `ds-table-toolbar.tsx` | 1,117 | 2 | DSTable sub | Step 7a |
| ~~`ds-table-detail-panel.tsx`~~ | 482 | 2 | DSTable sub | ~~Step 7a~~ ✅ |
| `grouped-table.tsx` | 300 | 2 | DSTable sub | Step 7a |
| `sort-button.tsx` | 212 | 2 | DSTable sub | Step 7a |
| `monthly-summary.tsx` | 166 | 2 | DSTable sub | Step 7a |
| `group-by-button.tsx` | ~100 | 2 | DSTable sub | Step 7a |
| `display-settings-menu.tsx` | 466 | ~1 | DSTable sub | Step 7a |
| ~~`ds-toolbar.tsx`~~ | 664 | ~1 | DSTable sub | ~~Step 7a~~ ✅ |
| `date-filter-dropdown.tsx` | 669 | 1 | DSTable sub | Step 7a |
| `amount-filter-dropdown.tsx` | 390 | ~1 | DSTable sub | Step 7a |
| `keyword-filter-dropdown.tsx` | 450 | ~1 | DSTable sub | Step 7a |
| `save-view-dialog.tsx` | ~100 | 1 | DSTable sub | Step 7a |
| `bulk-action-bar.tsx` | ~100 | ~1 | DSTable sub | Step 7a |
| `mercury-pro-badge.tsx` | ~50 | 2 | _(app-specific, keep)_ | — |

---

## Critical Path

```
Step 1 (replace existing)     -->  ✅ COMPLETE
Step 2a,2b,2c (simple)        -->  ✅ COMPLETE
Step 3a (RadioGroup)           -->  ✅ COMPLETE
Step 3b (Dropdown)             -->  ✅ COMPLETE
Step 3c (TextInput)            -->  ✅ COMPLETE

                                    Step 4a (Modal)
                                        |
                                    Step 4b (Tooltip)
                                        |
            +--------------------------++--------------+
            |                           |               |
    Step 5a (ChkboxGrp)         Step 5b (FileUpload)  Step 5c (Combobox)
                                                            ^
                                                also needs DSTagInput (Step 6 #1)
```

---

## Effort Summary

| Step | Sessions | Migrations | Old files deleted |
|------|----------|------------|-------------------|
| 1 — Replace existing | ~4 | 0 | 10 |
| 2 — Simple Phase 2 | ~3 | 3 | 1 |
| 3 — Input layer | ~3-4 | 3 | 3 |
| 4 — Modal chain | ~3-4 | 2 | 0 |
| 5 — Complex Phase 2 | ~4-6 | 3 | 1 |
| 6 — Phase 3 as-needed | ~12 | 12 | 1 |
| 7 — Phase 4 heavy | ~12+ | 8 | ~15 |
| **Total** | **~41-45** | **31** | **~31** |

---

## Column Definitions

| Column | Meaning |
|--------|---------|
| LOC | Lines of TypeScript/TSX in the component directory (source + tests + stories) |
| Files | Number of `.ts` / `.tsx` files |
| Imports | Number of files in `mercury-web/src/` (outside the component itself, excluding tests/stories) that import from this component |
| DS Deps | Other design-system modules this component imports internally |
