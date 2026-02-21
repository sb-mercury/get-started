# Design System Migration Inventory

> Snapshot taken Feb 20, 2026. Source: `mercury-web/src/design-system/`
> Target: `mercury-vibe-design/src/design-system/`

## Progress at a Glance

| | Done | Remaining | Skipped | Total |
|---|---|---|---|---|
| Components | 22 | 31 | — | 53 |
| Shared helpers | 7 | — | 2 | 9 |
| Token sets | 7 | — | — | 7 |
| Utils | 6 | — | — | 6 |

---

## Already Migrated

### Components (22)

DSAvatar, DSBadge, DSBanner, DSButton, DSButtonGroup, DSCard,
DSCheckbox, DSExpandable, DSIconList, DSKeyboardKey, DSLink,
DSLoadingIndicator (DSLoadingDots, DSLoadingSpinner,
DSLoadingProgress), DSLoadingSkeleton, DSMercuryLogo, DSMoneyAmount,
DSPaymentCardIcon, DSSelect, DSTabBar, DSTag, DSText, DSToast,
DSToggleSwitch

### Shared Helpers (7)

| Helper | Location |
|--------|----------|
| DSDefaultInputError | `src/design-system/shared/DSDefaultInputError/` |
| DSInputLabel | `src/design-system/shared/DSInputLabel/` |
| DSInputHelpText | `src/design-system/shared/DSInputHelpText/` |
| DSInputPopoverError | `src/design-system/shared/DSInputPopoverError/` |
| DSVisualCheckbox | `src/design-system/shared/DSVisualCheckbox/` |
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

## Known TODOs

- **DSInputPopoverError z-index**: Currently uses `--ds-z-index-dropdown`
  (50). In mercury-web this component reads `DSModalContext` to escalate
  its z-index above modals (`--tooltip-over-modal-z-index: 7`). When
  DSModal is migrated, add a `DSModalContext` provider so the popover
  can switch to `--ds-z-index-tooltip` when rendered inside a modal.

- **Missing icons for future phases**: The following FA Pro icons are
  needed by components not yet migrated. Add them to
  `src/icons/generate-icons.cjs` and regenerate when those components
  are in scope:
  - `faFileUpload` (light) — DSFileUpload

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

### Phase 2 — Medium Complexity, High Usage

Core interactive components. Larger surface area but heavily used,
so migrating them unblocks a lot of downstream work.

| # | Component | LOC | Files | Imports | DS Deps |
|---|-----------|-----|-------|---------|---------|
| 1 | DSModal | 1,518 | 22 | 666 | DSButton, DSCard, DSText, tokens |
| 2 | DSTooltip | 3,111 | 25 | 656 | DSButton, DSLink, DSModal, DSText, shared, tokens |
| 3 | DSTextInput | 2,561 | 20 | 391 | DSLink, DSText, DSTooltip, shared, tokens |
| 4 | DSCombobox | 4,969 | 22 | 388 | DSBadge, DSButton, DSCard, DSSelect, DSTag, DSTagInput, DSText, DSTextInput, DSTooltip, shared, tokens, utils |
| 5 | DSTextArea | 1,181 | 5 | 141 | DSText, shared, tokens |
| 6 | DSFileUpload | 3,481 | 16 | 121 | DSBadge, DSButton, DSModal, DSTag, DSText, DSTooltip, shared, tokens |
| 7 | DSDropdown | 1,915 | 16 | 108 | DSButton, DSText, shared, tokens |
| 8 | DSButtonGroup | — | — | 86 | _(already in Phase 1)_ |
| 9 | DSCheckboxGroup | 2,068 | 13 | 77 | DSCheckbox, DSText, DSTooltip, shared |
| 10 | DSRadioGroup | 1,939 | 14 | 44 | DSText, shared |
| 11 | DSSegmentedControl | 1,000 | 9 | 31 | DSCard, DSText |
| 12 | DSChip | 1,444 | 12 | 9 | DSButton, DSText |

---

### Phase 3 — Medium Complexity, Medium Usage

Useful but not on the critical path. Migrate as needed or in a
dedicated sweep.

| # | Component | LOC | Files | Imports | DS Deps |
|---|-----------|-----|-------|---------|---------|
| 1 | DSAccordion | 1,886 | 19 | 18 | DSButton, DSText |
| 2 | DSBreadcrumbs | 601 | 8 | 12 | DSLink, DSText, tokens |
| 3 | DSBulkActionIsland | 503 | 4 | 20 | DSText |
| 4 | DSCopyableText | 613 | 7 | 3 | DSButton, DSLink, DSText, DSTooltip, shared |
| 5 | DSDateRangeSelector | 3,609 | 12 | 52 | DSButton, DSCombobox, DSText, DSTextInput |
| 6 | DSEditableText | 977 | 5 | 5 | DSText, DSTooltip, tokens |
| 7 | DSInlineTextInput | 1,798 | 18 | 29 | DSText, DSTextInput, shared |
| 8 | DSPasswordInput | 1,007 | 11 | 14 | DSButton, DSText, DSTextInput, DSTooltip, shared |
| 9 | DSSplitButton | 1,000 | 5 | 17 | DSButton, DSDropdown, DSText |
| 10 | DSTagInput | 2,149 | 12 | 26 | DSTag, DSText, shared |
| 11 | DSTimezoneTooltip | 1,472 | 11 | 27 | DSText, DSTooltip |
| 12 | DSPageHeader | 305 | 4 | 20 | DSBadge, DSButton, DSButtonGroup, DSEditableText, DSSplitButton, DSText |

---

### Phase 4 — High Complexity

Large, dependency-heavy components. Migrate last when most of their
DS dependencies already exist in this repo.

| # | Component | LOC | Files | Imports | DS Deps |
|---|-----------|-----|-------|---------|---------|
| 1 | DSTable | 14,437 | 96 | 343 | 20+ deps (nearly the entire DS) |
| 2 | DSAccountSelector | 3,440 | 29 | 69 | DSAvatar, DSMercuryLogo, DSModal, DSText, DSTooltip, shared, tokens |
| 3 | DSPaymentCard | 4,844 | 15 | 53 | DSButton, DSText, DSTooltip, shared, tokens |
| 4 | DSFoyer | 2,233 | 18 | 74 | DSCard, DSDropdown, DSLink, DSMercuryLogo, DSText, tokens |
| 5 | DSPhoneInput | 2,449 | 16 | 23 | DSButton, DSText, DSTextInput, DSTooltip, shared, utils |
| 6 | DSAddressInput | 1,196 | 8 | 23 | DSCombobox, DSText |
| 7 | DSConsolidateToDropdown | 579 | 4 | 3 | DSButton, DSDropdown, DSText |
| 8 | DSSubNav | 668 | 9 | 4 | DSCheckboxGroup, DSSelect, DSText |

---

## Dependency Graph (key edges)

Components that are dependencies for many others — migrating these
early unblocks the most downstream work.

```
DSText ──────────── required by everything
DSButton ────────── Modal, Dropdown, Tooltip, FileUpload, Expandable, ...
DSCard ──────────── Modal, Combobox, Foyer, SegmentedControl
DSTooltip ───────── TextInput, Combobox, FileUpload, PhoneInput, ...
DSDropdown ──────── Foyer, SplitButton, ConsolidateToDropdown
shared/ ─────────── TextInput, Combobox, FileUpload, PhoneInput, ...
tokens/ ─────────── Card, Combobox, Dropdown, Modal, TextInput, ...
```

Already migrated: DSText, DSButton, DSBadge, DSAvatar, DSCheckbox,
DSLink, DSMoneyAmount, DSPaymentCardIcon, DSSelect, DSBanner,
DSButtonGroup, DSCard, DSExpandable, DSIconList, DSKeyboardKey,
DSLoadingIndicator, DSLoadingSkeleton, DSMercuryLogo, DSTabBar,
DSTag, DSToast, DSToggleSwitch

---

## Column Definitions

| Column | Meaning |
|--------|---------|
| LOC | Lines of TypeScript/TSX in the component directory (source + tests + stories) |
| Files | Number of `.ts` / `.tsx` files |
| Imports | Number of files in `mercury-web/src/` (outside the component itself, excluding tests/stories) that import from this component |
| DS Deps | Other design-system modules this component imports internally |
