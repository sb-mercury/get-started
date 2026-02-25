import {DSChip} from '@/design-system/DSChip/DSChip'
import {DSBooleanChip} from '@/design-system/DSChip/Variants/DSBooleanChip/DSBooleanChip'
import {DSDropdownChip} from '@/design-system/DSChip/Variants/DSDropdownChip/DSDropdownChip'
import {faTag} from '@fortawesome/pro-regular-svg-icons'
import {faFilter} from '@fortawesome/pro-solid-svg-icons'
import {useState} from 'react'

export function DSChipDefaultDemo() {
  return (
    <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
      <DSChip label="Static chip" />
      <DSChip label="With icon" decorativeIcon={faTag} />
      <DSChip label="Active" active />
      <DSChip label="Truncated long label text" truncate />
    </div>
  )
}

export function DSChipBooleanDemo() {
  const [active, setActive] = useState(false)
  return (
    <div style={{display: 'flex', gap: 8}}>
      <DSBooleanChip
        label="Toggle me"
        active={active}
        onClick={() => setActive(!active)}
      />
      <DSBooleanChip
        label="With icon"
        decorativeIcon={faFilter}
        active={active}
        onClick={() => setActive(!active)}
      />
    </div>
  )
}

export function DSChipDropdownDemo() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(false)
  return (
    <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
      <DSDropdownChip label="Dropdown" open={open} onClick={() => setOpen(!open)} />
      <DSDropdownChip
        label="Active"
        active={active}
        onRemove={() => setActive(false)}
        onClick={() => setActive(true)}
      />
    </div>
  )
}

export function DSChipDisabledDemo() {
  return (
    <div style={{display: 'flex', gap: 8}}>
      <DSChip label="Disabled" disabled />
      <DSChip label="Active disabled" active disabled />
      <DSBooleanChip label="Boolean disabled" disabled />
      <DSDropdownChip label="Dropdown disabled" disabled />
    </div>
  )
}

export const dsChipDSVariantComponents: Record<string, React.ComponentType> = {
  Default: DSChipDefaultDemo,
  Boolean: DSChipBooleanDemo,
  Dropdown: DSChipDropdownDemo,
  Disabled: DSChipDisabledDemo,
}
