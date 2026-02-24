import {TopNav} from '@/components/core'
import {DSAvatarAllStatesDemo} from './demos/avatar-demos'
import {DSButtonSmallDemo} from './demos/button-demos'
import {DSDropdownDefaultDemo} from './demos/dropdown-demos'
import {DSAccordionDefaultDemo} from './demos/ds-accordion-demos'
import {DSAccountSelectorDefaultDemo} from './demos/ds-account-selector-demos'
import {DSAddressInputDefaultDemo} from './demos/ds-address-input-demos'
import {DSBadgeAllTypesDemo} from './demos/ds-badge-demos'
import {DSBannerDefaultDemo} from './demos/ds-banner-demos'
import {DSBreadcrumbsDefaultDemo} from './demos/ds-breadcrumbs-demos'
import {DSBulkActionIslandDefaultDemo} from './demos/ds-bulk-action-island-demos'
import {DSButtonGroupDefaultDemo} from './demos/ds-button-group-demos'
import {DSCardDefaultDemo} from './demos/ds-card-demos'
import {
  DSCheckboxGroupDefaultDemo,
  DSCheckboxGroupWithHeaderDemo,
} from './demos/ds-checkbox-group-demos'
import {DSChipDefaultDemo} from './demos/ds-chip-demos'
import {DSConsolidateToDropdownDefaultDemo} from './demos/ds-consolidate-to-dropdown-demos'
import {DSCopyableTextDefaultDemo} from './demos/ds-copyable-text-demos'
import {DSDateRangeSelectorDefaultDemo} from './demos/ds-date-range-selector-demos'
import {DSEditableTextDefaultDemo} from './demos/ds-editable-text-demos'
import {DSExpandableDefaultDemo} from './demos/ds-expandable-demos'
import {DSFileUploadDefaultDemo} from './demos/ds-file-upload-demos'
import {DSFoyerCardDemo} from './demos/ds-foyer-demos'
import {DSIconListDefaultDemo} from './demos/ds-icon-list-demos'
import {DSInlineTextInputDefaultDemo} from './demos/ds-inline-text-input-demos'
import {DSKeyboardKeyDefaultDemo} from './demos/ds-keyboard-key-demos'
import {DSLoadingIndicatorDefaultDemo} from './demos/ds-loading-indicator-demos'
import {DSLoadingSkeletonDefaultDemo} from './demos/ds-loading-skeleton-demos'
import {DSMercuryLogoDefaultDemo} from './demos/ds-mercury-logo-demos'
import {DSMoneyAmountAllDemo} from './demos/ds-money-amount-demos'
import {DSPageHeaderTitleOnlyDemo} from './demos/ds-page-header-demos'
import {DSPasswordInputDefaultDemo} from './demos/ds-password-input-demos'
import {DSPaymentCardAllVariantsDemo} from './demos/ds-payment-card-demos'
import {DSPaymentCardIconAllDemo} from './demos/ds-payment-card-icon-demos'
import {DSPhoneInputDefaultDemo} from './demos/ds-phone-input-demos'
import {DSSegmentedControlDefaultDemo} from './demos/ds-segmented-control-demos'
import {DSSelectDefaultDemo} from './demos/ds-select-demos'
import {DSSubNavDefaultDemo} from './demos/ds-sub-nav-demos'
import {DSTabBarDefaultDemo} from './demos/ds-tab-bar-demos'
import {DSTableDSDefaultDemo} from './demos/ds-table-ds-demos'
import {DSTagDefaultDemo} from './demos/ds-tag-demos'
import {DSTagInputDefaultDemo} from './demos/ds-tag-input-demos'
import {
  DSDefaultInputErrorDefaultDemo,
  DSInputLabelDefaultDemo,
  DSTextDefaultDemo,
} from './demos/ds-text-demos'
import {DSTextAreaDefaultDemo} from './demos/ds-textarea-demos'
import {DSTimezoneTooltipDefaultDemo} from './demos/ds-timezone-tooltip-demos'
import {DSToastDefaultDemo} from './demos/ds-toast-demos'
import {DSToggleSwitchDefaultDemo} from './demos/ds-toggle-switch-demos'
import {FilterMenuDefaultDemo, InlineComboboxDefaultDemo} from './demos/filter-demos'
import {
  DSCheckboxDefaultDemo,
  DSComboboxDefaultDemo,
  DSRadioGroupDefaultDemo,
} from './demos/form-demos'
import {GroupedTableDefaultDemo} from './demos/grouped-table-demos'
import {IconDefaultDemo} from './demos/icon-demos'
import {DSLinkAllStatesDemo} from './demos/link-demos'
import {DSModalSizesDemo} from './demos/modal-demos'
import {DSSplitButtonDemo} from './demos/split-button-demos'
import {
  DSTextInputDefaultDemo,
  dsTextInputVariantComponents,
} from './demos/text-input-ds-demos'
import {
  DSTableToolbarTransactionsDemo,
  MonthlySummaryDefaultDemo,
} from './demos/toolbar-demos'
import {DSTooltipDefaultDemo} from './demos/tooltip-demos'
import type {ComponentInfo} from './types'

export const componentRegistry: ComponentInfo[] = [
  {
    name: 'DSAvatar',
    category: 'ui',
    description:
      'Avatar component with multiple types (transaction initials, roles, image, Mercury, merchant, financial institution) and two sizes (small 28px, large 40px). Transaction avatars use color-coded backgrounds based on the first letter of the name.',
    usedIn: [
      'Transactions.tsx',
      'AccountDetail.tsx',
      'Recipients.tsx',
      'Dashboard.tsx',
    ],
    variants: [
      {
        name: 'All States',
        description: 'Overview of all avatar types and sizes',
        props: {},
      },
      {
        name: 'Transaction Small',
        description: 'Small (28px) transaction avatars with letter-based colors',
        props: {variant: 'trx-small'},
      },
      {
        name: 'Transaction Large',
        description: 'Large (40px) transaction avatars with letter-based colors',
        props: {variant: 'trx-large'},
      },
      {
        name: 'Role Avatars',
        description: 'Role-based avatars (Admin, Custom, Bookkeeper, Card Only)',
        props: {variant: 'role'},
      },
      {
        name: 'Special Avatars',
        description:
          'Special avatar types (Mercury, Merchant, Financial Institution)',
        props: {variant: 'special'},
      },
    ],
    component: DSAvatarAllStatesDemo,
  },
  {
    name: 'DSLink',
    category: 'ui',
    description:
      'Standalone link component with variants, sizes, icon positions, and full interactive states (hover, focus, disabled).',
    usedIn: ['Cards.tsx'],
    variants: [
      {
        name: 'All States',
        description:
          'All variants/sizes/states for design review (primary/secondary, icon left/right, hover/focus/disabled).',
        props: {},
      },
    ],
    component: DSLinkAllStatesDemo,
  },
  {
    name: 'DSBadge',
    category: 'ui',
    description:
      'Badge component for status indicators with 11 types (neutral, pearl, highlight, success, warning, error, pending, failed, cancelled, user-role, locked), optional icon, hovered states, and text truncation.',
    usedIn: ['Transactions.tsx', 'Cards.tsx'],
    variants: [
      {
        name: 'All Types',
        description:
          'All badge types, transaction states, user roles, icons, hover states, and truncation',
        props: {},
      },
    ],
    component: DSBadgeAllTypesDemo,
  },
  {
    name: 'DSMoneyAmount',
    category: 'ui',
    description:
      'Formatted dollar amount with superscript cents, abbreviation (K/M/B/T), sign control, green-positive coloring, and strikethrough.',
    usedIn: ['Transactions.tsx', 'Dashboard.tsx', 'ds-table-detail-panel.tsx'],
    variants: [
      {
        name: 'All Variants',
        description:
          'Sizes, positive/negative, abbreviated, no superscript, strikethrough, hidden currency',
        props: {},
      },
    ],
    component: DSMoneyAmountAllDemo,
  },
  {
    name: 'DSModal',
    category: 'ui',
    description:
      'Modal dialog component with overlay, focus management, and scroll locking. Supports Dialog (confirm/destructive), Form (title + close icon), and SplitForm (two-tone background) variants.',
    usedIn: [],
    variants: [
      {
        name: 'Sizes',
        description: 'Small, Medium, Large, and XLarge modal sizes',
        props: {variant: 'sizes'},
      },
      {
        name: 'Dialog',
        description:
          'Confirmation dialog with async confirm action and loading state',
        props: {variant: 'dialog'},
      },
      {
        name: 'Destructive Dialog',
        description: 'Destructive confirmation dialog with red confirm button',
        props: {variant: 'destructive'},
      },
      {
        name: 'Form',
        description:
          'Form modal with title, sub-heading, close icon, and button container',
        props: {variant: 'form'},
      },
      {
        name: 'Split Form',
        description: 'Two-tone split form with title bar icon and two-column layout',
        props: {variant: 'split-form'},
      },
    ],
    component: DSModalSizesDemo,
  },
  {
    name: 'DSPageHeader',
    category: 'ui',
    description:
      'Page-level header with title, optional badge, and up to two action controls. Supports editable titles via DSEditableText.',
    usedIn: [
      'Cards.tsx',
      'Recipients.tsx',
      'Payments.tsx',
      'AccountDetail.tsx',
      'Transactions.tsx',
      'Invoicing.tsx',
      'Insights.tsx',
    ],
    variants: [
      {
        name: 'Title Only',
        description: 'Minimal page header with just a title',
        props: {},
      },
      {
        name: 'With Controls',
        description: 'Page header with badge, alternate control, and main control',
        props: {variant: 'with-controls'},
      },
      {
        name: 'Editable',
        description: 'Page header with editable title text',
        props: {variant: 'editable'},
      },
    ],
    component: DSPageHeaderTitleOnlyDemo,
  },
  {
    name: 'DSPaymentCard',
    category: 'ui',
    description:
      'Visual representation of a Mercury payment card with optional click-to-reveal and click-to-copy functionality. Supports debit/credit variants, physical/virtual, status indicators, and a shiny 3D hover effect.',
    usedIn: ['Cards.tsx'],
    variants: [
      {
        name: 'All Variants',
        description: 'All card design variants side by side',
        props: {},
      },
      {
        name: 'Revealable',
        description: 'Card with reveal-on-click interaction',
        props: {variant: 'revealable'},
      },
      {
        name: 'Status Indicators',
        description: 'Cards showing frozen, cancelled, and expired states',
        props: {variant: 'status'},
      },
    ],
    component: DSPaymentCardAllVariantsDemo,
  },
  {
    name: 'DSPaymentCardIcon',
    category: 'ui',
    description:
      'Small icon-sized representation of a Mercury card. Supports debit/credit types, physical/virtual realms, and two sizes.',
    usedIn: ['Cards.tsx'],
    variants: [
      {
        name: 'All Variants',
        description: 'Small and large sizes for debit/credit physical/virtual cards',
        props: {},
      },
    ],
    component: DSPaymentCardIconAllDemo,
  },
  {
    name: 'Icon',
    category: 'ui',
    description:
      'Standardized Font Awesome icon wrapper with consistent sizing (default and small).',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description:
          'Default size icons (24x24px container, 13px icon) - most icons should use this variant',
        props: {size: 'default'},
      },
      {
        name: 'Small',
        description:
          'Small size icons (20x20px container, 11px icon) for compact contexts',
        props: {size: 'small'},
      },
    ],
    component: IconDefaultDemo,
  },
  {
    name: 'DSTableToolbar',
    category: 'ui',
    description:
      'Table toolbar with filters, sorting, grouping, and export actions.',
    usedIn: ['Transactions.tsx'],
    variants: [
      {
        name: 'Transactions Page',
        description:
          'Full toolbar with view menu, filters, quick filters (Date, Keyword, Amount), and all table actions',
        props: {variant: 'transactions'},
      },
      {
        name: 'Minimal',
        description:
          'Simplified toolbar with just view menu, filters, and display button',
        props: {variant: 'minimal'},
      },
      {
        name: 'With Active Filters',
        description: 'Toolbar showing active filter count and grouping indicator',
        props: {variant: 'activeFilters'},
      },
    ],
    component: DSTableToolbarTransactionsDemo,
  },
  {
    name: 'InlineCombobox',
    category: 'ui',
    description: 'Inline dropdown for selecting values in table cells.',
    usedIn: ['Transactions.tsx', 'ComponentGallery.tsx'],
    variants: [
      {
        name: 'Default',
        description: 'Combobox with a selected value',
        props: {},
      },
      {
        name: 'Placeholder',
        description: 'Combobox with no value selected, showing placeholder',
        props: {variant: 'placeholder'},
      },
      {
        name: 'Error State',
        description: 'Combobox in error state with red styling',
        props: {variant: 'error'},
      },
      {
        name: 'Disabled',
        description: 'Combobox in disabled state, not interactive',
        props: {variant: 'disabled'},
      },
    ],
    component: InlineComboboxDefaultDemo,
  },
  {
    name: 'DSTable',
    category: 'ui',
    description:
      'Data table with compound subcomponents, sortable headers, typed cell variants (text, amount, badge, date, avatar, checkbox, icon, link, button, name), row selection, and loading/empty status overlays.',
    usedIn: [
      'Transactions.tsx',
      'AccountDetail.tsx',
      'Cards.tsx',
      'BillPay.tsx',
      'Recipients.tsx',
      'Invoicing.tsx',
      'TaxesFiling.tsx',
    ],
    variants: [
      {
        name: 'Default',
        description: 'Basic 4-column table with Text cells and no sorting',
        props: {},
      },
      {
        name: 'Sortable (TanStack)',
        description:
          'Sortable columns using TanStack React Table and DSTable.HeadCell.Sortable',
        props: {variant: 'sortable'},
      },
      {
        name: 'Cell Types',
        description:
          'Showcase of cell variants: Text with subLabel, Amount, Date, Badge, IconText',
        props: {variant: 'cellTypes'},
      },
      {
        name: 'Selection',
        description:
          'Checkbox column with select-all behavior using HeadCell.Checkbox and Cell.Checkbox',
        props: {variant: 'selection'},
      },
      {
        name: 'Loading',
        description: 'Table with status="pending" showing loading cell skeletons',
        props: {variant: 'loading'},
      },
      {
        name: 'Empty',
        description: 'Table with status="noData" showing the empty state overlay',
        props: {variant: 'empty'},
      },
    ],
    component: DSTableDSDefaultDemo,
  },
  {
    name: 'TopNav',
    category: 'core',
    description:
      'Top navigation with search, actions, notifications, and user menu.',
    usedIn: ['Layout.tsx'],
    variants: [
      {
        name: 'Default',
        description: 'Standard top navigation with logged-in user',
        props: {},
      },
    ],
    component: TopNav,
  },
  {
    name: 'DSButton',
    category: 'ui',
    description:
      'Button component with 5 variants, 2 sizes, icons, and loading states.',
    usedIn: [],
    variants: [
      {
        name: 'Small Variants',
        description:
          'Small size buttons (height 32px) - Primary, Secondary, Tertiary, Destructive, and Floating variants with icon configurations and states',
        props: {variant: 'small'},
      },
      {
        name: 'Large Variants',
        description:
          'Large size buttons (height 40px) - Primary, Secondary, Tertiary, Destructive, and Floating variants with icon configurations and states',
        props: {variant: 'large'},
      },
    ],
    component: DSButtonSmallDemo,
  },
  {
    name: 'DSSplitButton',
    category: 'ui',
    description:
      'Split button combining a primary action with a dropdown trigger for secondary actions. Supports an optional leading icon.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Split button with text-only and icon variants',
        props: {},
      },
    ],
    component: DSSplitButtonDemo,
  },
  {
    name: 'DSDropdown',
    category: 'ui',
    description:
      'Menu button that triggers a dropdown menu of action items. Supports icons, dangerous actions, disabled items, and configurable placement.',
    usedIn: ['Sidebar.tsx', 'TopNav.tsx'],
    variants: [
      {
        name: 'Default',
        description: 'Basic dropdown with three items',
        props: {},
      },
      {
        name: 'With Icons',
        description: 'Dropdown items with left-side icons',
        props: {variant: 'withIcons'},
      },
      {
        name: 'Dangerous',
        description: 'Dropdown with a dangerous delete action',
        props: {variant: 'dangerous'},
      },
      {
        name: 'Disabled Items',
        description: 'Dropdown with some items disabled',
        props: {variant: 'disabled'},
      },
    ],
    component: DSDropdownDefaultDemo,
  },
  {
    name: 'MonthlySummary',
    category: 'ui',
    description:
      'Financial summary showing net change, money in/out with expand/collapse.',
    usedIn: ['Transactions.tsx'],
    variants: [
      {
        name: 'Default (Positive)',
        description: 'Summary with positive net change shown in green',
        props: {},
      },
      {
        name: 'Negative Net Change',
        description: 'Summary with negative net change shown in default text color',
        props: {variant: 'negative'},
      },
      {
        name: 'Custom Period Label',
        description: 'Summary with a custom period label and no toggle button',
        props: {variant: 'customPeriod'},
      },
    ],
    component: MonthlySummaryDefaultDemo,
  },
  {
    name: 'GroupedTable',
    category: 'ui',
    description:
      'Grouped table view with expand/collapse and transaction summaries.',
    usedIn: ['Transactions.tsx'],
    variants: [
      {
        name: 'Default',
        description:
          'Grouped table view with expandable groups, showing transaction counts and money totals',
        props: {},
      },
    ],
    component: GroupedTableDefaultDemo,
  },
  {
    name: 'FilterMenu',
    category: 'ui',
    description:
      'Multi-category filter popover with date picker, search, and filter modes.',
    usedIn: ['Transactions.tsx', 'ds-toolbar.tsx', 'ds-table-toolbar.tsx'],
    variants: [
      {
        name: 'Default',
        description:
          'Filter menu button with popover in default state (no filters active)',
        props: {},
      },
      {
        name: 'With Date Filter',
        description: 'Filter menu with date filter preset active',
        props: {variant: 'dateFilter'},
      },
      {
        name: 'With Multiple Filters',
        description: 'Filter menu with multiple filters active (date + amount)',
        props: {variant: 'multipleFilters'},
      },
      {
        name: 'With Categories Filter',
        description:
          'Filter menu with categories filter active showing search, filter modes, and category checkboxes',
        props: {variant: 'categoriesFilter'},
      },
    ],
    component: FilterMenuDefaultDemo,
  },
  {
    name: 'DSTextInput',
    category: 'ui',
    description:
      'Design-system text input with label, error/help text, prefix/suffix, hidden label, and dollar variant.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Overview showing basic, prefix, error, and disabled states',
        props: {},
      },
      ...Object.entries(dsTextInputVariantComponents).map(([name, _component]) => ({
        name,
        description: `${name} variant`,
        props: {variant: name},
      })),
    ],
    component: DSTextInputDefaultDemo,
  },
  {
    name: 'DSCombobox',
    category: 'ui',
    description: 'Combobox dropdown with label, states, and clearable option.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Empty combobox with label and placeholder',
        props: {},
      },
      {
        name: 'With Value',
        description: 'Combobox with a selected value',
        props: {variant: 'withValue'},
      },
      {
        name: 'Clearable',
        description: 'Combobox with clear button when value is selected',
        props: {variant: 'clearable'},
      },
      {
        name: 'Error State',
        description: 'Combobox in error state with error message',
        props: {variant: 'error'},
      },
      {
        name: 'Disabled',
        description: 'Combobox in disabled state',
        props: {variant: 'disabled'},
      },
      {
        name: 'With Help Text',
        description: 'Combobox with helper text below',
        props: {variant: 'helpText'},
      },
    ],
    component: DSComboboxDefaultDemo,
  },
  {
    name: 'DSCheckbox',
    category: 'ui',
    description: 'Checkbox with multiple label styles and state variants.',
    usedIn: ['ds-table.tsx', 'filter-menu.tsx'],
    variants: [
      {
        name: 'Checkbox Only',
        description: 'Checkbox without any label',
        props: {variant: 'checkboxOnly'},
      },
      {
        name: 'Checkbox Only (Checked)',
        description: 'Checked checkbox without label',
        props: {variant: 'checkboxOnlyChecked'},
      },
      {
        name: 'With Simple Label',
        description: 'Checkbox with a simple text label',
        props: {variant: 'simpleLabel'},
      },
      {
        name: 'With Simple Label (Checked)',
        description: 'Checked checkbox with simple label',
        props: {variant: 'simpleLabelChecked'},
      },
      {
        name: 'With Sublabel',
        description: 'Checkbox with label and sublabel beneath',
        props: {variant: 'sublabel'},
      },
      {
        name: 'With Sublabel (Checked)',
        description: 'Checked checkbox with label and sublabel',
        props: {variant: 'sublabelChecked'},
      },
      {
        name: 'Indeterminate',
        description: 'Checkbox in indeterminate state (for partial selection)',
        props: {variant: 'indeterminate'},
      },
      {
        name: 'Disabled States',
        description: 'Disabled checkboxes in various states',
        props: {variant: 'disabled'},
      },
    ],
    component: DSCheckboxDefaultDemo,
  },
  {
    name: 'DSCheckboxGroup',
    category: 'ui',
    description:
      'Checkbox group with fieldset/legend semantics, column/row/none layouts, selection limit, block style, and error state.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description:
          'Column, block row, selection limit, error, and disabled states',
        props: {},
      },
    ],
    component: DSCheckboxGroupDefaultDemo,
  },
  {
    name: 'DSCheckboxGroupWithHeader',
    category: 'ui',
    description:
      'Checkbox group header with Select All / Deselect All / Inverse controls, block style support, and error state.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'With controls, without controls, and block style',
        props: {},
      },
    ],
    component: DSCheckboxGroupWithHeaderDemo,
  },
  {
    name: 'DSFileUpload',
    category: 'ui',
    description:
      'File upload with drag-and-drop, compact button variant, upload states (uploading/success/failed), and multi-file support.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Single file, multi-file, compact, and upload state demos',
        props: {},
      },
    ],
    component: DSFileUploadDefaultDemo,
  },
  {
    name: 'DSSelect',
    category: 'ui',
    description:
      'Select dropdown built on Ariakit with label, error/help text, sub-labels, and keyboard navigation.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Empty select with placeholder',
        props: {},
      },
      {
        name: 'With Value',
        description: 'Select with a pre-selected value',
        props: {variant: 'withValue'},
      },
      {
        name: 'With Sub-labels',
        description: 'Options with sub-labels for additional context',
        props: {variant: 'subLabels'},
      },
      {
        name: 'Error State',
        description: 'Select in error state with error message',
        props: {variant: 'error'},
      },
      {
        name: 'Disabled',
        description: 'Select in disabled state',
        props: {variant: 'disabled'},
      },
      {
        name: 'With Help Text',
        description: 'Select with helper text below',
        props: {variant: 'helpText'},
      },
    ],
    component: DSSelectDefaultDemo,
  },
  {
    name: 'DSSegmentedControl',
    category: 'ui',
    description:
      'Linear set of 2-4 segment buttons with selected state, dividers, clip-path borders, and two sizes. Supports text and icon content.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Three-option segmented control with label',
        props: {},
      },
      {
        name: 'Small',
        description: 'Small size (32px height)',
        props: {variant: 'small'},
      },
      {
        name: 'Hidden Label',
        description: 'Visually hidden label for accessibility',
        props: {variant: 'hiddenLabel'},
      },
      {
        name: 'Disabled',
        description: 'Disabled state',
        props: {variant: 'disabled'},
      },
    ],
    component: DSSegmentedControlDefaultDemo,
  },
  {
    name: 'DSChip',
    category: 'ui',
    description:
      'Compact chip component with active/inactive states, decorative and control icons. Includes DSBooleanChip (toggle) and DSDropdownChip (menu trigger with chevron/remove) variants.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Static chips with various configurations',
        props: {},
      },
      {
        name: 'Boolean',
        description: 'Interactive toggle chips',
        props: {variant: 'boolean'},
      },
      {
        name: 'Dropdown',
        description: 'Menu trigger chips with chevron and remove',
        props: {variant: 'dropdown'},
      },
      {
        name: 'Disabled',
        description: 'Disabled state across all variants',
        props: {variant: 'disabled'},
      },
    ],
    component: DSChipDefaultDemo,
  },
  {
    name: 'DSTextArea',
    category: 'ui',
    description:
      'Multiline text input with auto-resize, row-based or fill-height sizing, character limit progress bar, error/help text, and accessible labelling.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Empty textarea with label and placeholder',
        props: {},
      },
      {
        name: 'With Value',
        description: 'Textarea with pre-filled text showing auto-resize',
        props: {variant: 'withValue'},
      },
      {
        name: 'Error State',
        description: 'Textarea with error message below',
        props: {variant: 'error'},
      },
      {
        name: 'Disabled',
        description: 'Textarea in disabled state',
        props: {variant: 'disabled'},
      },
      {
        name: 'With Help Text',
        description: 'Textarea with helper text below',
        props: {variant: 'helpText'},
      },
      {
        name: 'Progress Bar',
        description: 'Textarea with character limit progress bar (interactive)',
        props: {variant: 'progressBar'},
      },
      {
        name: 'Fill Height',
        description: 'Textarea that fills its parent container height',
        props: {variant: 'fillHeight'},
      },
      {
        name: 'Custom Rows',
        description: 'Textarea with custom min/max row configuration',
        props: {variant: 'customRows'},
      },
    ],
    component: DSTextAreaDefaultDemo,
  },
  {
    name: 'DSText',
    category: 'ui',
    description:
      'Typography component with 18 text sizes, 25 semantic colours, and modifiers (bold, italic, underline, ellipsis). Polymorphic tag prop.',
    usedIn: ['DSSelect.tsx', 'DSDefaultInputError.tsx'],
    variants: [
      {
        name: 'Default',
        description: 'Overview of sizes and modifiers',
        props: {},
      },
      {
        name: 'All Sizes',
        description: 'Every text size from title-hero to micro-demi',
        props: {variant: 'allSizes'},
      },
      {
        name: 'Colors',
        description: 'All semantic colour options',
        props: {variant: 'colors'},
      },
      {
        name: 'Modifiers',
        description: 'Bold, italic, underline, and ellipsis',
        props: {variant: 'modifiers'},
      },
      {
        name: 'Custom Tags',
        description: 'Rendering as h1, h2, p, label, span',
        props: {variant: 'customTags'},
      },
    ],
    component: DSTextDefaultDemo,
  },
  {
    name: 'DSInputLabel',
    category: 'ui',
    description:
      'Shared input label component with default, error, and disabled states. Wraps DSText as a <label> element.',
    usedIn: ['DSSelect.tsx'],
    variants: [
      {
        name: 'Default',
        description: 'Normal label state',
        props: {},
      },
      {
        name: 'Error State',
        description: 'Label in error state (red text)',
        props: {variant: 'error'},
      },
      {
        name: 'Disabled',
        description: 'Label in disabled state (grey text)',
        props: {variant: 'disabled'},
      },
    ],
    component: DSInputLabelDefaultDemo,
  },
  {
    name: 'DSDefaultInputError',
    category: 'ui',
    description:
      'Error message component with warning icon and red text. Used below form inputs to display validation errors.',
    usedIn: ['DSSelect.tsx'],
    variants: [
      {
        name: 'Default',
        description: 'Single error message',
        props: {},
      },
      {
        name: 'Multiple Errors',
        description: 'Multiple error messages stacked',
        props: {variant: 'multiple'},
      },
    ],
    component: DSDefaultInputErrorDefaultDemo,
  },
  {
    name: 'DSRadioGroup',
    category: 'ui',
    description: 'Radio group with simple and block variants, orientation options.',
    usedIn: ['filter-menu.tsx', 'amount-filter-dropdown.tsx'],
    variants: [
      {
        name: 'Simple (Default)',
        description: 'Basic radio buttons with labels, stacked vertically',
        props: {variant: 'simple'},
      },
      {
        name: 'Simple with Description',
        description: 'Radio buttons with labels and descriptions',
        props: {variant: 'simpleDescription'},
      },
      {
        name: 'Block',
        description: 'Radio buttons inside rounded card containers',
        props: {variant: 'block'},
      },
      {
        name: 'Block with Description',
        description: 'Block style with labels and descriptions',
        props: {variant: 'blockDescription'},
      },
      {
        name: 'Horizontal',
        description: 'Radio buttons arranged horizontally',
        props: {variant: 'horizontal'},
      },
      {
        name: 'Error State',
        description: 'Radio group in error state',
        props: {variant: 'error'},
      },
      {
        name: 'Disabled',
        description: 'Disabled radio group',
        props: {variant: 'disabled'},
      },
    ],
    component: DSRadioGroupDefaultDemo,
  },
  {
    name: 'DSBanner',
    category: 'ui',
    description:
      'Displays a prominent message with optional icon and action. Used for alerts, warnings, and informational banners.',
    usedIn: ['Dashboard.tsx'],
    variants: [
      {
        name: 'Default',
        description: 'All banner variants',
        props: {},
      },
    ],
    component: DSBannerDefaultDemo,
  },
  {
    name: 'DSButtonGroup',
    category: 'ui',
    description:
      'Groups multiple buttons together with shared styling and optional selection state.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Button group variants',
        props: {},
      },
    ],
    component: DSButtonGroupDefaultDemo,
  },
  {
    name: 'DSLoadingIndicator',
    category: 'ui',
    description:
      'Animated loading indicators: dots, spinner, and circular progress bar. Each supports dark-background mode.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'All three indicator types',
        props: {},
      },
      {
        name: 'Animated Progress',
        description: 'Progress bar with live animation',
        props: {variant: 'progress'},
      },
      {
        name: 'Dark Background',
        description: 'Indicators on dark background',
        props: {variant: 'dark'},
      },
    ],
    component: DSLoadingIndicatorDefaultDemo,
  },
  {
    name: 'DSLoadingSkeleton',
    category: 'ui',
    description:
      'Placeholder skeleton shapes (line, circle, rectangle) shown while content is loading.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Skeleton shape variants',
        props: {},
      },
    ],
    component: DSLoadingSkeletonDefaultDemo,
  },
  {
    name: 'DSMercuryLogo',
    category: 'ui',
    description:
      'Mercury logo in multiple color variants (default, black, white) and two sizes.',
    usedIn: ['Header.tsx'],
    variants: [
      {
        name: 'Default',
        description: 'Logo color and size variants',
        props: {},
      },
    ],
    component: DSMercuryLogoDefaultDemo,
  },
  {
    name: 'DSCard',
    category: 'ui',
    description:
      'Elevated surface for grouping related content. Supports shadow, border, transparent background, and renders as div, button, or anchor depending on props.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Card style variants',
        props: {},
      },
    ],
    component: DSCardDefaultDemo,
  },
  {
    name: 'DSIconList',
    category: 'ui',
    description:
      'Vertical list of items, each with a colored icon and text label. Supports small and large sizes.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Small and large icon list',
        props: {},
      },
    ],
    component: DSIconListDefaultDemo,
  },
  {
    name: 'DSToggleSwitch',
    category: 'ui',
    description:
      'On/off toggle switch with label, label positioning, hidden label for accessibility, and disabled states.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Toggle switch states and configurations',
        props: {},
      },
    ],
    component: DSToggleSwitchDefaultDemo,
  },
  {
    name: 'DSExpandable',
    category: 'ui',
    description:
      'Disclosure widget that collapses/expands content with animation. Supports extra labels, icon placement, and disabled state.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Expandable variants',
        props: {},
      },
    ],
    component: DSExpandableDefaultDemo,
  },
  {
    name: 'DSFoyer',
    category: 'ui',
    description:
      'Foyer layout components for onboarding and sign-up flows. Includes DSFoyerCard (content card with heading, subheading, toast, right pane), DSFoyerCardButtonContainer (responsive button layout), and DSFoyerBackground (full-page background with Mercury logo and navigation bar).',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'DSFoyerCard with heading, subheading, and button container',
        props: {},
      },
    ],
    component: DSFoyerCardDemo,
  },
  {
    name: 'DSKeyboardKey',
    category: 'ui',
    description:
      'Renders a keyboard key visual for text keys (Escape, Enter, etc.) and icon keys (arrows, command, option, etc.). Supports inverted backgrounds.',
    usedIn: [],
    variants: [
      {
        name: 'Text Keys',
        description: 'Standard text keyboard keys',
        props: {},
      },
      {
        name: 'Icon Keys',
        description: 'Icon-based keyboard keys (arrows, modifiers)',
        props: {},
      },
      {
        name: 'Inverted',
        description: 'Keys on dark/inverted background',
        props: {},
      },
    ],
    component: DSKeyboardKeyDefaultDemo,
  },
  {
    name: 'DSTag',
    category: 'ui',
    description:
      'Inline tag/chip for labelling items. Supports clickable, removable, disabled, and truncated text states.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description:
          'All tag states: default, clickable, removable, disabled, truncated',
        props: {},
      },
    ],
    component: DSTagDefaultDemo,
  },
  {
    name: 'DSTagInput',
    category: 'ui',
    description:
      'Tag input for entering and managing string tags with suggestions dropdown, keyboard navigation, validation, and paste support.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description:
          'Basic tag input, with suggestions, select-best-match, and suggestions-only modes',
        props: {},
      },
      {
        name: 'Controlled',
        description: 'Controlled tag input with external state management',
        props: {variant: 'controlled'},
      },
      {
        name: 'States',
        description: 'Help text, error, disabled, and validation states',
        props: {variant: 'states'},
      },
    ],
    component: DSTagInputDefaultDemo,
  },
  {
    name: 'DSTabBar',
    category: 'ui',
    description:
      'Horizontal or vertical tab bar for switching between views. Supports sequential mode, disabled tabs, and hidden tabs.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Horizontal tab bar',
        props: {},
      },
      {
        name: 'Vertical',
        description: 'Vertical tab bar with left indicator',
        props: {},
      },
      {
        name: 'Sequential',
        description: 'Vertical tabs where future steps are disabled',
        props: {},
      },
      {
        name: 'Disabled Tabs',
        description: 'Tab bar with specific tabs disabled',
        props: {},
      },
    ],
    component: DSTabBarDefaultDemo,
  },
  {
    name: 'DSSubNav',
    category: 'ui',
    description:
      'Vertical sub-navigation for switching between sections within a page. Supports item counts, disabled items, and accessible labelling.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Basic sub-nav with selectable items',
        props: {},
      },
      {
        name: 'With Counts',
        description: 'Sub-nav items with count badges',
        props: {variant: 'counts'},
      },
      {
        name: 'With Disabled Items',
        description: 'Sub-nav with disabled items',
        props: {variant: 'disabled'},
      },
    ],
    component: DSSubNavDefaultDemo,
  },
  {
    name: 'DSToast',
    category: 'ui',
    description:
      'Notification toast with fade-in/out animation. Supports success, error, and loading icons plus an optional action button.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Basic toast triggered by button',
        props: {},
      },
      {
        name: 'With Icons',
        description: 'Toasts with success, error, and loading icons',
        props: {},
      },
      {
        name: 'With Action',
        description: 'Toast with an action button (Undo)',
        props: {},
      },
    ],
    component: DSToastDefaultDemo,
  },
  {
    name: 'DSAddressInput',
    category: 'ui',
    description:
      'Address autocomplete input that suggests full addresses as the user types. Wraps DSCombobox with mock address data (replaces Google Maps API in prototype).',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Address input with selection and parsed address display',
        props: {},
      },
      {
        name: 'States',
        description: 'Help text, error, and disabled states',
        props: {variant: 'states'},
      },
      {
        name: 'Prefilled',
        description: 'Pre-filled input text with suggestions',
        props: {variant: 'prefilled'},
      },
    ],
    component: DSAddressInputDefaultDemo,
  },
  {
    name: 'DSAccordion',
    category: 'ui',
    description:
      'Vertically stacked set of interactive headings that each reveal or hide associated content. Supports numbered, icon, and custom headers with expand/collapse animation.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Numbered, icon, custom header, and no-border variants',
        props: {},
      },
    ],
    component: DSAccordionDefaultDemo,
  },
  {
    name: 'DSBreadcrumbs',
    category: 'ui',
    description:
      'Navigation breadcrumbs showing nested page structure. Supports link and button types, read-only mode, and automatic elision of long paths.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Basic, elided, read-only, and button-type breadcrumbs',
        props: {},
      },
    ],
    component: DSBreadcrumbsDefaultDemo,
  },
  {
    name: 'DSBulkActionIsland',
    category: 'ui',
    description:
      'Floating action bar that appears when items are selected. Shows selection count, action buttons, and optional clear selection. Slides in/out with animation.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Interactive demo with selection counter and action buttons',
        props: {},
      },
    ],
    component: DSBulkActionIslandDefaultDemo,
  },
  {
    name: 'DSCopyableText',
    category: 'ui',
    description:
      'Input-styled value with a copy-to-clipboard button. Supports plain text and link values, with tooltip status feedback (idle/copied/error).',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Text value, link value, hidden label, and long text variants',
        props: {},
      },
    ],
    component: DSCopyableTextDefaultDemo,
  },
  {
    name: 'DSConsolidateToDropdown',
    category: 'ui',
    description:
      'Dynamically displays menu items inline or collapses overflow items into a "More" dropdown when container space is limited. Uses ResizeObserver to recalculate on resize.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description:
          'Interactive demo with resizable container showing consolidation behavior',
        props: {},
      },
    ],
    component: DSConsolidateToDropdownDefaultDemo,
  },
  {
    name: 'DSDateRangeSelector',
    category: 'ui',
    description:
      'Date range picker with named presets combobox, From/To text inputs, and calendar month picker. Supports clamping, named date range inference, and keyboard navigation.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Date range selector with combobox and calendar',
        props: {},
      },
    ],
    component: DSDateRangeSelectorDefaultDemo,
  },
  {
    name: 'DSEditableText',
    category: 'ui',
    description:
      'Inline editable text field. Appears as regular text until hovered/focused, then becomes editable. Supports heading styles, multiline, error state, and secondary text.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description:
          'Default, heading, multiline, error, secondary text, and read-only variants',
        props: {},
      },
    ],
    component: DSEditableTextDefaultDemo,
  },
  {
    name: 'DSTooltip',
    category: 'ui',
    description:
      'Tooltip component with arrow, portal rendering, and z-index management. Includes Hint (icon/underlined text) and Copyable (click-to-copy) variants.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Basic tooltip with placement options',
        props: {variant: 'default'},
      },
      {
        name: 'Hint',
        description: 'Icon and underlined text hint tooltips',
        props: {variant: 'hint'},
      },
      {
        name: 'Copyable',
        description: 'Click-to-copy with status feedback',
        props: {variant: 'copyable'},
      },
    ],
    component: DSTooltipDefaultDemo,
  },
  {
    name: 'DSInlineTextInput',
    category: 'ui',
    description:
      'Inline text input styled to sit within text. Supports labels, error states with popovers, prefix/suffix, and blur-on-enter. Dollar and Percentage variants with Cleave.js formatting.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Default, dollar, percentage, error, and disabled variants',
        props: {},
      },
    ],
    component: DSInlineTextInputDefaultDemo,
  },
  {
    name: 'DSPasswordInput',
    category: 'ui',
    description:
      'Password input with show/hide toggle button. Built on DSTextInput with a visibility toggle subcomponent and tooltip.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Current-password, new-password, error, and disabled variants',
        props: {},
      },
    ],
    component: DSPasswordInputDefaultDemo,
  },
  {
    name: 'DSTimezoneTooltip',
    category: 'ui',
    description:
      'Displays a datetime with a tooltip showing timezone conversions. Supports device time, UTC, additional timezones, and relative time.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description:
          'Default, custom format, additional timezones, and styled variants',
        props: {},
      },
    ],
    component: DSTimezoneTooltipDefaultDemo,
  },
  {
    name: 'DSAccountSelector',
    category: 'ui',
    description:
      'Account picker dropdown with bank avatars, balance display, and link/remove account options. Built on Ariakit Select.',
    usedIn: ['bill-pay/AmountAndSource.tsx', 'send-money/AmountAndSource.tsx'],
    variants: [
      {
        name: 'Default',
        description:
          'Default, with value, error, disabled, link account, remove account, no accounts, and hidden label variants',
        props: {},
      },
    ],
    component: DSAccountSelectorDefaultDemo,
  },
  {
    name: 'DSPhoneInput',
    category: 'ui',
    description:
      'Phone number input with country code picker, as-you-type formatting, and flag display. Supports international numbers, NANP formatting, and country search.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'Default, prefilled, error, and disabled variants',
        props: {},
      },
    ],
    component: DSPhoneInputDefaultDemo,
  },
]
