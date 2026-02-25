import DSDropdown from '@/design-system/DSDropdown/DSDropdown'
import {faCopy} from '@fortawesome/pro-regular-svg-icons'
import {faLink, faPencil, faTrashCan} from '@fortawesome/pro-solid-svg-icons'

export function DSDropdownDefaultDemo() {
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
          <DSDropdown
            portal
            menuButtonProps={{
              children: 'Actions',
              variant: {style: 'tertiary', size: 'small'},
            }}
            dropdownMenuItems={[
              {
                uniqueId: 'edit',
                label: 'Edit',
                onClick: () => {},
              },
              {
                uniqueId: 'duplicate',
                label: 'Duplicate',
                onClick: () => {},
              },
              {
                uniqueId: 'copy-link',
                label: 'Copy Link',
                onClick: () => {},
              },
            ]}
          />
        </div>
      </div>
    </div>
  )
}

export function DSDropdownWithIconsDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          With Icons
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSDropdown
            portal
            menuButtonProps={{
              children: 'Actions',
              variant: {style: 'tertiary', size: 'small'},
            }}
            dropdownMenuItems={[
              {
                uniqueId: 'edit',
                label: 'Edit',
                onClick: () => {},
                icon: {icon: faPencil, side: 'left'},
              },
              {
                uniqueId: 'duplicate',
                label: 'Duplicate',
                onClick: () => {},
                icon: {icon: faCopy, side: 'left'},
              },
              {
                uniqueId: 'copy-link',
                label: 'Copy Link',
                onClick: () => {},
                icon: {icon: faLink, side: 'left'},
              },
            ]}
          />
        </div>
      </div>
    </div>
  )
}

export function DSDropdownDangerousDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          With Dangerous Item
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSDropdown
            portal
            menuButtonProps={{
              children: 'Actions',
              variant: {style: 'tertiary', size: 'small'},
            }}
            dropdownMenuItems={[
              {
                uniqueId: 'edit',
                label: 'Edit',
                onClick: () => {},
                icon: {icon: faPencil, side: 'left'},
              },
              {
                uniqueId: 'duplicate',
                label: 'Duplicate',
                onClick: () => {},
                icon: {icon: faCopy, side: 'left'},
              },
              {
                uniqueId: 'delete',
                label: 'Delete',
                onClick: () => {},
                icon: {icon: faTrashCan, side: 'left'},
                dangerous: true,
              },
            ]}
          />
        </div>
      </div>
    </div>
  )
}

export function DSDropdownDisabledDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          With Disabled Items
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSDropdown
            portal
            menuButtonProps={{
              children: 'Actions',
              variant: {style: 'tertiary', size: 'small'},
            }}
            dropdownMenuItems={[
              {
                uniqueId: 'edit',
                label: 'Edit',
                onClick: () => {},
                icon: {icon: faPencil, side: 'left'},
              },
              {
                uniqueId: 'duplicate',
                label: 'Duplicate',
                onClick: () => {},
                icon: {icon: faCopy, side: 'left'},
                disabled: true,
              },
              {
                uniqueId: 'copy-link',
                label: 'Copy Link',
                onClick: () => {},
                icon: {icon: faLink, side: 'left'},
                disabled: true,
              },
            ]}
          />
        </div>
      </div>
    </div>
  )
}
