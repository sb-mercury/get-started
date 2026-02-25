import type {IDSDropdownMenuItemProps} from '@/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem'
import DSSplitButton from '@/design-system/DSSplitButton/DSSplitButton'
import {faPlus} from '@fortawesome/pro-solid-svg-icons'

const defaultItems: IDSDropdownMenuItemProps[] = [
  {uniqueId: 'label-1', label: 'Label', onClick: () => {}},
  {uniqueId: 'label-2', label: 'Label', onClick: () => {}},
]

export function DSSplitButtonDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Default
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSSplitButton onPrimaryClick={() => {}} dropdownMenuItems={defaultItems}>
            Label
          </DSSplitButton>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          With Leading Icon
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSSplitButton
            icon={faPlus}
            onPrimaryClick={() => {}}
            dropdownMenuItems={defaultItems}
          >
            Label
          </DSSplitButton>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Disabled
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSSplitButton
            disabled
            onPrimaryClick={() => {}}
            dropdownMenuItems={defaultItems}
          >
            Label
          </DSSplitButton>
          <DSSplitButton
            icon={faPlus}
            disabled
            onPrimaryClick={() => {}}
            dropdownMenuItems={defaultItems}
          >
            Label
          </DSSplitButton>
        </div>
      </div>
    </div>
  )
}
