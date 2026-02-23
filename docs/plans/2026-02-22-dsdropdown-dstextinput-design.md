# DSDropdown + DSTextInput Migration Design

## DSDropdown (Step 3b)

Ariakit-based dropdown with 3 subcomponents: DSDropdownMenu, DSDropdownMenuButton, DSDropdownMenuItem. Replaces Radix-based prototype at `src/components/ui/dropdown-menu.tsx`.

### Strip
- Analytics (TAnalyticsClickEvent, useAnalytics)
- dataTestId/dataTestIds
- type-zoo (ExtractStrict, OmitStrict) — inline equivalents

### Files
```
src/design-system/DSDropdown/
  DSDropdown.tsx + .module.css
  DSDropdownMenu/DSDropdownMenu.tsx + .module.css
  DSDropdownMenuButton/DSDropdownMenuButton.tsx
  DSDropdownMenuItem/DSDropdownMenuItem.tsx + .module.css
```

### Consumer impact
15 imports of old dropdown-menu.tsx. Full API change (Radix primitives → single DSDropdown component).

## DSTextInput (Step 3c)

Render-prop pattern. DSTextInputBase handles UI/state, wrappers provide `toInput` callback. Convert class component to functional. All 3 variants (Cleave, Dollar, Masked).

### Strip
- dataTestIds, ForForm variants
- generateUniqueId → React.useId()
- isNotNil → inline null check
- DISABLE_AUTOCOMPLETE_STRING → 'off'

### New dependencies
- cleave.js (for Cleave/Dollar variants)
- react-text-mask-hoc (for Masked variant)

### Files
```
src/design-system/DSTextInput/
  DSTextInput.tsx
  DSTextInputBase/DSTextInputBase.tsx + .module.css
  Variants/
    DSTextInputCleave/DSTextInputCleave.tsx
    DSTextInputDollar/DSTextInputDollar.tsx
    DSTextInputMasked/DSTextInputMasked.tsx + .module.css
```

### Consumer impact
1 import of old ds-text-input.tsx.

## Execution order
DSDropdown first, then DSTextInput.
