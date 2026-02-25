import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import {faGear} from '@fortawesome/pro-regular-svg-icons'
import {faPlus} from '@fortawesome/pro-solid-svg-icons'

export function DSPageHeaderTitleOnlyDemo() {
  return <DSPageHeader title="Transactions" />
}

export function DSPageHeaderWithControlsDemo() {
  return (
    <DSPageHeader
      title="Invoicing"
      badge={<DSBadge badgeType="pearl" label="Pro" />}
      alternateControl={
        <DSButton
          variant={{
            style: 'tertiary',
            size: 'small',
            icon: {icon: faGear, side: 'left'},
          }}
        >
          Settings
        </DSButton>
      }
      mainControl={
        <DSButton
          variant={{
            style: 'secondary',
            size: 'small',
            icon: {icon: faPlus, side: 'left'},
          }}
        >
          Create
        </DSButton>
      }
    />
  )
}

export function DSPageHeaderEditableDemo() {
  return (
    <DSPageHeader
      title="Ops & Payroll"
      editableTextProps={{
        canEdit: true,
        onSaveText: () => {},
      }}
    />
  )
}

export const dsPageHeaderVariantComponents: Record<string, React.ComponentType> = {
  'Title Only': DSPageHeaderTitleOnlyDemo,
  'With Controls': DSPageHeaderWithControlsDemo,
  Editable: DSPageHeaderEditableDemo,
}
