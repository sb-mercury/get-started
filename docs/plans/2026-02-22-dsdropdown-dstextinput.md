# DSDropdown + DSTextInput Migration Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Migrate DSDropdown and DSTextInput (with all variants) from mercury-web into `src/design-system/`, update consumers, delete old prototypes.

**Architecture:** DSDropdown is an Ariakit MenuProvider/Menu/MenuButton/MenuItem compound component. DSTextInput uses a render-prop pattern where DSTextInputBase handles all UI/state and wrappers provide the `<input>` via `toInput`. Variants (Cleave, Dollar, Masked) need external formatting libs.

**Tech Stack:** React, Ariakit, CSS Modules, cleave.js, react-text-mask-hoc

---

## Part A: DSDropdown

### Task 1: Create DSDropdownMenuItem

**Files:**
- Create: `src/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem.tsx`
- Create: `src/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem.module.css`

Port from mercury-web `DSDropdown/Subcomponents/DSDropdownMenuItem/`. Strip: `dataTestId`, analytics (`TAnalyticsClickEvent`, `useAnalytics`). Keep: icon support (left/right), dangerous state, disabled, subLabel with placement, hideOnClick.

CSS: Port mercury-web styles. Use `@import '../../../mixins.css'` for `transparent-outline`, `visually-hidden`, `focus-ring-default-background`.

Key imports to translate:
- `~/design-system/DSText` → `@/design-system/DSText/DSText`
- `~/design-system/shared/types` → `@/design-system/shared/types` (already migrated)
- `~/design-system/tokens/colors/utils` → `@/design-system/tokens/colors/utils`
- `~/utils/FontAwesome/types` → just use `@fortawesome/fontawesome-common-types` `IconDefinition`
- Strip `useAnalytics`, `trackClick`, `TAnalyticsClickEvent`

For the Icon sub-component inside MenuItem, use `FontAwesomeIcon` from `@fortawesome/react-fontawesome` with `colorNameToVar('icon-tertiary')`.

**Verify:** `yarn build`

---

### Task 2: Create DSDropdownMenu

**Files:**
- Create: `src/design-system/DSDropdown/DSDropdownMenu/DSDropdownMenu.tsx`
- Create: `src/design-system/DSDropdown/DSDropdownMenu/DSDropdownMenu.module.css`

Port from mercury-web `DSDropdown/Subcomponents/DSDropdownMenu/`. Uses Ariakit `Menu` + `useMenuContext`. Maps over `menuItems` array to render `DSDropdownMenuItem` instances. Strip: analytics passthrough, `getAnchorRect`.

CSS: Use `--ds-z-index-dropdown` instead of `--popup-menu-z-index`. Use `--ds-background-surface-floating` for background. Shadow: use `.shadow-L3` from mixins or inline the box-shadow.

**Verify:** `yarn build`

---

### Task 3: Create DSDropdownMenuButton

**Files:**
- Create: `src/design-system/DSDropdown/DSDropdownMenuButton/DSDropdownMenuButton.tsx`

Port from mercury-web. Uses Ariakit `MenuButton` + `useMenuContext`, renders a `DSButton` with chevron icon toggling up/down based on open state. Strip: `dataTestId`, analytics. Strip `type-zoo` (`OmitStrict`) — use TypeScript `Omit` instead.

Key: Import `DSButton` from `@/design-system/DSButton/DSButton` and its types. Import `faChevronDown`/`faChevronUp` from `@/icons`.

**Verify:** `yarn build`

---

### Task 4: Create DSDropdown (parent)

**Files:**
- Create: `src/design-system/DSDropdown/DSDropdown.tsx`
- Create: `src/design-system/DSDropdown/DSDropdown.module.css`

Port from mercury-web. Uses Ariakit `MenuProvider` + `useMenuStore`. Composes the 3 subcomponents. Strip: `dataTestId`, analytics, `type-zoo`.

The placement type should be inlined:
```ts
type TDSDropdownPlacement = 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'
```

CSS: Just the container with `position: relative` and `svg { pointer-events: none }`.

**Verify:** `yarn build`

---

### Task 5: Add DSDropdown gallery demo + registry

**Files:**
- Create: `src/lib/component-registry/demos/dropdown-demos.tsx`
- Modify: `src/lib/component-registry/registry.ts`

Create demos showing:
1. Basic dropdown with 3 menu items
2. Dropdown with icons (left side)
3. Dropdown with dangerous item
4. Dropdown with disabled items
5. Dropdown with subLabels

Register in registry with `DSDropdown` name, category `ui`.

**Verify:** `yarn build`

---

### Task 6: Update DSDropdown consumers

**Files to update** (simple consumers that can use DSDropdown directly):
- `src/components/core/Sidebar.tsx`
- `src/components/core/TopNav.tsx`
- `src/components/core/ActionToolbar.tsx`
- `src/components/core/ActionToolbarV2.tsx`
- `src/pages/AccountDetail.tsx`
- `src/pages/Recipients.tsx`
- `src/pages/TaxesFiling.tsx`
- `src/lib/component-registry/demos/split-button-demos.tsx`

Each consumer currently uses Radix primitives (DropdownMenu + DropdownMenuTrigger + DropdownMenuContent + DropdownMenuItem). Convert to DSDropdown with `dropdownMenuItems` array.

Pattern:
```tsx
// Old Radix pattern
<DropdownMenu>
  <DropdownMenuTrigger asChild><button>...</button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem onClick={...}>Edit</DropdownMenuItem>
    <DropdownMenuItem onClick={...} variant="destructive">Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>

// New DSDropdown pattern
<DSDropdown
  menuButtonProps={{label: '...', variant: {style: 'tertiary', size: 'small'}}}
  dropdownMenuItems={[
    {uniqueId: 'edit', label: 'Edit', onClick: ...},
    {uniqueId: 'delete', label: 'Delete', onClick: ..., dangerous: true},
  ]}
/>
```

**Note:** Some consumers use custom triggers (not DSButton). For these, wrap with Ariakit `MenuProvider` and use `DSDropdownMenu` directly, or adapt the trigger to work with DSDropdownMenuButton.

**Files to KEEP using old dropdown-menu.tsx** (deferred to later steps):
- `src/components/ui/ds-combobox.tsx` (Step 5c)
- `src/components/ui/ds-table-toolbar.tsx` (Step 7a)
- `src/components/ui/inline-combobox.tsx` (Step 7a)
- `src/components/ui/sort-button.tsx` (Step 7a)
- `src/components/ui/group-by-button.tsx` (Step 7a)
- `src/components/ui/display-settings-menu.tsx` (Step 7a)
- `src/components/ui/bulk-action-bar.tsx` (Step 7a)
- `src/components/ui/ds-split-button.tsx` (Step 6 #2)
- `src/components/ui/filter-menu.tsx` (already uses DSRadioGroup, dropdown parts deferred)

Do NOT delete `dropdown-menu.tsx` yet — these deferred consumers still need it.

**Verify:** `yarn build`

---

### Task 7: Remove old dropdown CSS (that's no longer used)

After updating consumers, check which `.ds-dropdown-*` CSS classes in `src/components.css` are no longer referenced. Remove any that are only used by the now-updated consumers. Keep any still used by deferred consumers.

**Verify:** `yarn build`

---

## Part B: DSTextInput

### Task 8: Install dependencies

Run:
```bash
yarn add cleave.js react-text-mask-hoc
yarn add -D @types/cleave.js
```

Check if types are needed for react-text-mask-hoc (it may have its own).

**Verify:** `yarn build`

---

### Task 9: Create MercuryCleave wrapper

**Files:**
- Create: `src/design-system/DSTextInput/MercuryCleave/MercuryCleave.tsx`

Port from mercury-web `src/components/MercuryCleave/index.tsx`. It's a wrapper around `cleave.js/react` that:
- Handles Android onChange timing issues (debounce)
- Fixes Unicode minus sign (− → -)
- Forces re-render via `key={JSON.stringify(options)}`
- Bridges Cleave's callback ref to React's ref API

**Verify:** `yarn build`

---

### Task 10: Create DSTextInputBase (functional conversion)

**Files:**
- Create: `src/design-system/DSTextInput/DSTextInputBase/DSTextInputBase.tsx`
- Create: `src/design-system/DSTextInput/DSTextInputBase/DSTextInputBase.module.css`

Convert the mercury-web class component to a functional component with hooks:
- `this.state.inputFocused` → `useState(false)`
- `this.uniqueId` → `useId()`
- `this.onInputFocus/Blur/KeyDown/Change` → functions in component body
- `this.props.suffixFocusesInput` → local const
- `generateUniqueId` → `React.useId()`
- `isNotNil(x)` → `x != null`
- `DISABLE_AUTOCOMPLETE_STRING` → `'nope'` (a string browsers don't recognize)
- Strip `dataTestIds`

Keep the render-prop pattern (`toInput` callback) — this is core architecture.

Import translations:
- `DSText` → `@/design-system/DSText/DSText`
- `DSDefaultInputError` → `@/design-system/shared/DSDefaultInputError/DSDefaultInputError`
- `DSInputLabel` → `@/design-system/shared/DSInputLabel/DSInputLabel`
- `DSInputPopoverError` → `@/design-system/shared/DSInputPopoverError/DSInputPopoverError`
- `TDSInputPopoverErrorPopoverPosition` → from `@/design-system/shared/DSInputPopoverError/DSInputPopoverError`
- `TDSTextInputType` → from `@/design-system/shared/types` (add to existing file)
- `colorNameToVar` → `@/design-system/tokens/colors/utils`

CSS: Port the mercury-web `DSTextInputBase/styles.module.css`. Uses mixins: `body-default`, `label-demi`, `text-input-box-base`, `text-input-box-padding`, `text-input-label-base`, `text-input-iOS-font-size`, `transparent-outline`, `visually-hidden`. Most are already in `src/mixins.css` and `src/design-system/DSText/mixins.css`. May need to add `text-input-iOS-font-size` (or skip it since this is a prototype with no iOS target).

**Verify:** `yarn build`

---

### Task 11: Create DSTextInput (base wrapper)

**Files:**
- Create: `src/design-system/DSTextInput/DSTextInput.tsx`

Simple wrapper that passes a plain `<input>` via `toInput`:
```tsx
const DSTextInput = React.forwardRef<HTMLInputElement, IDSTextInputProps>(
  (props, ref) => (
    <DSTextInputBase
      {...props}
      toInput={(inputProps, inputType) => (
        <input {...inputProps} type={inputType} ref={ref} />
      )}
    />
  ),
)
```

**Verify:** `yarn build`

---

### Task 12: Create DSTextInputCleave variant

**Files:**
- Create: `src/design-system/DSTextInput/Variants/DSTextInputCleave/DSTextInputCleave.tsx`

Uses `MercuryCleave` instead of plain `<input>` in the `toInput` callback. Accepts `cleaveOptions` prop.

**Verify:** `yarn build`

---

### Task 13: Create DSTextInputDollar variant

**Files:**
- Create: `src/design-system/DSTextInput/Variants/DSTextInputDollar/DSTextInputDollar.tsx`

Hardcodes `prefix="$"` and passes Cleave numeral options. Props: `wholeNumber`, `allowNegativeValues`.

**Verify:** `yarn build`

---

### Task 14: Create DSTextInputMasked variant

**Files:**
- Create: `src/design-system/DSTextInput/Variants/DSTextInputMasked/DSTextInputMasked.tsx`
- Create: `src/design-system/DSTextInput/Variants/DSTextInputMasked/DSTextInputMasked.module.css`

Uses a `textMaskComponent` prop and `react-text-mask-hoc`'s `InputAdapter`. CSS is minimal (just `height: 24px` on input). The mercury-web version is a class component — convert to functional.

**Verify:** `yarn build`

---

### Task 15: Add DSTextInput gallery demos + registry

**Files:**
- Create: `src/lib/component-registry/demos/text-input-ds-demos.tsx`
- Modify: `src/lib/component-registry/registry.ts`

Create demos:
1. Basic text input with label
2. With prefix ($)
3. With error message
4. With help text
5. Disabled state
6. With popover error
7. Dollar variant
8. Hidden label

**Verify:** `yarn build`

---

### Task 16: Update DSTextInput consumer + delete old

**Files:**
- Modify: `src/components/ui/ds-text-input.tsx` consumers (only 1 import)
- Delete: `src/components/ui/ds-text-input.tsx`
- Modify: `src/components.css` — remove `.ds-text-input-*` CSS section

**Verify:** `yarn build` + `yarn lint`

---

### Task 17: Update documentation

**Files:**
- Modify: `.cursor/rules/figma.mdc`
- Modify: `.agents/skills/ds-migration/SKILL.md`
- Modify: `docs/MIGRATION_PLAN.md`

Mark Steps 3b and 3c as done. Add DSDropdown, DSDropdownMenu, DSDropdownMenuButton, DSDropdownMenuItem, DSTextInput, DSTextInputCleave, DSTextInputDollar, DSTextInputMasked to migrated lists. Update component counts.

---

### Task 18: Final verification

Run: `yarn build` + `yarn lint` + `yarn lint:css` + `yarn format`

All must pass cleanly.
