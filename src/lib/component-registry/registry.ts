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
import {DSFullScreenModalStandardDemo} from './demos/ds-full-screen-modal-demos'
import {DSIconListDefaultDemo} from './demos/ds-icon-list-demos'
import {DSInlineTextInputDefaultDemo} from './demos/ds-inline-text-input-demos'
import {DSKeyboardKeyDefaultDemo} from './demos/ds-keyboard-key-demos'
import {DSFlexDefaultDemo} from './demos/ds-layout-primitives-demos'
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
import {
  DSCheckboxDefaultDemo,
  DSComboboxDefaultDemo,
  DSRadioGroupDefaultDemo,
} from './demos/form-demos'
import {IconDefaultDemo} from './demos/icon-demos'
import {DSLinkAllStatesDemo} from './demos/link-demos'
import {DSModalSizesDemo} from './demos/modal-demos'
import {DSSplitButtonDemo} from './demos/split-button-demos'
import {
  DSTextInputDefaultDemo,
  dsTextInputVariantComponents,
} from './demos/text-input-ds-demos'
import {DSTooltipDefaultDemo} from './demos/tooltip-demos'
import type {ComponentInfo} from './types'

export const componentRegistry: ComponentInfo[] = [
  {
    name: 'DSAvatar',
    category: 'ui',
    description:
      'Avatar component with multiple types and two sizes (28px, 40px). Supports transaction initials, roles, image, Mercury, merchant, and financial institution variants.',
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
      'Standalone link with variants, sizes, and icon positions. Includes hover, focus, and disabled states.',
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
      'Status indicator badge with 11 types and optional icon. Supports hovered states and text truncation.',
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
      'Formatted dollar amount with superscript cents and abbreviation. Supports sign control, positive coloring, and strikethrough.',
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
      'Modal dialog with overlay, focus management, and scroll locking. Supports Dialog, Form, and SplitForm variants.',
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
    name: 'DSFullScreenModal',
    category: 'ui',
    description:
      'Full-viewport overlay for multi-step flows and focused tasks. Supports standard, chromeless, and success variants.',
    usedIn: ['FlowContext.tsx'],
    variants: [
      {
        name: 'Standard',
        description: 'Three-column layout with sidebar progress and close button',
        props: {variant: 'standard'},
      },
      {
        name: 'Chromeless',
        description: 'Full-screen overlay with floating logo bar and no sidebar',
        props: {variant: 'chromeless'},
      },
      {
        name: 'Success',
        description:
          'Celebration screen with centered content and minimal close control',
        props: {variant: 'success'},
      },
    ],
    component: DSFullScreenModalStandardDemo,
  },
  {
    name: 'DSPageHeader',
    category: 'ui',
    description:
      'Page-level header with title, optional badge, and action controls. Supports editable titles via DSEditableText.',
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
      'Visual Mercury payment card with reveal and copy interactions. Supports debit/credit, physical/virtual, and status variants.',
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
      'Small icon-sized Mercury card representation. Supports debit/credit, physical/virtual, and two sizes.',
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
      'Font Awesome icon wrapper with consistent sizing. Supports default (24px) and small (20px) containers.',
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
    name: 'DSTable',
    category: 'ui',
    description:
      'Data table with sortable headers and typed cell variants. Supports row selection, compound subcomponents, and status overlays.',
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
    description: 'Button with 5 style variants, 2 sizes, icons, and loading states.',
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
      'Primary action button with a dropdown trigger for secondary actions. Supports an optional leading icon.',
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
      'Menu button that triggers a dropdown of action items. Supports icons, dangerous actions, and disabled items.',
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
    name: 'DSTextInput',
    category: 'ui',
    description:
      'Text input with label, error/help text, and prefix/suffix. Includes hidden label and dollar variant.',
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
      'Checkbox group with fieldset/legend semantics and multiple layouts. Supports selection limit, block style, and error state.',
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
      'Checkbox group header with Select All / Deselect All / Inverse controls. Supports block style and error state.',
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
      'File upload with drag-and-drop and compact button variant. Supports upload states and multi-file selection.',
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
      'Select dropdown built on Ariakit with label and error/help text. Supports sub-labels and keyboard navigation.',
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
      'Linear set of 2-4 segment buttons with selected state and dividers. Supports two sizes and text or icon content.',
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
      'Compact chip with active/inactive states and icon support. Includes boolean toggle and dropdown menu trigger variants.',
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
      'Multiline text input with auto-resize and character limit progress bar. Supports row-based and fill-height sizing.',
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
      'Typography component with 18 sizes, 25 colours, and style modifiers. Polymorphic tag prop for semantic HTML.',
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
      'Prominent message banner with optional icon and action. Used for alerts, warnings, and informational notices.',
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
      'Animated loading indicators in three styles: dots, spinner, and circular progress. Supports dark-background mode.',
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
      'Elevated surface for grouping related content. Renders as div, button, or anchor with shadow and border options.',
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
      'On/off toggle switch with label positioning and accessibility support. Includes disabled states.',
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
      'Disclosure widget that collapses/expands content with animation. Supports extra labels and icon placement.',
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
      'Foyer layout for onboarding and sign-up flows. Includes card, button container, and full-page background components.',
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
      'Keyboard key visual for text and icon keys. Supports standard and inverted backgrounds.',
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
      'Inline tag for labelling items. Supports clickable, removable, disabled, and truncated states.',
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
      'Tag input for entering and managing string tags. Supports suggestions dropdown, keyboard navigation, and paste.',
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
      'Horizontal or vertical tab bar for switching between views. Supports sequential mode and disabled tabs.',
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
      'Vertical sub-navigation for switching between page sections. Supports item counts and disabled items.',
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
      'Notification toast with fade-in/out animation. Supports success, error, and loading icons with optional action.',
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
      'Address autocomplete input that suggests addresses as the user types. Wraps DSCombobox with mock address data.',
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
      'Vertically stacked disclosure headings with expand/collapse animation. Supports numbered, icon, and custom headers.',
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
      'Navigation breadcrumbs showing nested page structure. Supports link/button types and automatic elision.',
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
      'Floating action bar that appears when items are selected. Shows selection count with action buttons and slide animation.',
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
      'Input-styled value with a copy-to-clipboard button. Supports plain text and link values with tooltip feedback.',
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
      'Displays menu items inline and collapses overflow into a "More" dropdown. Recalculates on container resize.',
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
      'Date range picker with named presets, From/To inputs, and calendar. Supports clamping and keyboard navigation.',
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
      'Inline editable text that becomes editable on hover/focus. Supports heading styles, multiline, and error state.',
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
      'Tooltip with arrow and portal rendering. Includes Hint and Copyable (click-to-copy) variants.',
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
      'Inline text input styled to sit within text. Supports dollar and percentage formatting with Cleave.js.',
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
      'Password input with show/hide toggle button. Built on DSTextInput with visibility toggle and tooltip.',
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
      'Datetime display with tooltip showing timezone conversions. Supports device time, UTC, and relative time.',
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
      'Account picker dropdown with bank avatars and balance display. Built on Ariakit Select.',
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
    name: 'Layout Primitives',
    category: 'ui',
    description:
      'Composable layout primitives. DSFlex is the base flex container; DSStack defaults to column; DSHStack/DSVStack add center alignment for row/column.',
    usedIn: [],
    variants: [
      {
        name: 'Default',
        description: 'All layout primitives: DSFlex, DSStack, DSHStack, DSVStack',
        props: {},
      },
    ],
    component: DSFlexDefaultDemo,
  },
  {
    name: 'DSPhoneInput',
    category: 'ui',
    description:
      'Phone number input with country code picker and as-you-type formatting. Supports international numbers and country search.',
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
