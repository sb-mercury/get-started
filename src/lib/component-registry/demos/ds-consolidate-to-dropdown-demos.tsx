import DSButton from '@/design-system/DSButton/DSButton'
import DSConsolidateToDropdown from '@/design-system/DSConsolidateToDropdown/DSConsolidateToDropdown'
import {faCopy} from '@fortawesome/pro-regular-svg-icons'
import {faLink, faPencil, faPlus, faTrashCan} from '@fortawesome/pro-solid-svg-icons'
import {useState} from 'react'

const menuItems = [
  {
    menuItem: <DSButton variant={{style: 'tertiary', size: 'small'}}>Edit</DSButton>,
    dropdownMenuItem: {
      uniqueId: 'edit',
      label: 'Edit',
      onClick: () => {},
      icon: {icon: faPencil, side: 'left' as const},
    },
  },
  {
    menuItem: <DSButton variant={{style: 'tertiary', size: 'small'}}>Copy</DSButton>,
    dropdownMenuItem: {
      uniqueId: 'copy',
      label: 'Copy',
      onClick: () => {},
      icon: {icon: faCopy, side: 'left' as const},
    },
  },
  {
    menuItem: <DSButton variant={{style: 'tertiary', size: 'small'}}>Link</DSButton>,
    dropdownMenuItem: {
      uniqueId: 'link',
      label: 'Copy Link',
      onClick: () => {},
      icon: {icon: faLink, side: 'left' as const},
    },
  },
  {
    menuItem: (
      <DSButton variant={{style: 'tertiary', size: 'small'}}>Create</DSButton>
    ),
    dropdownMenuItem: {
      uniqueId: 'create',
      label: 'Create',
      onClick: () => {},
      icon: {icon: faPlus, side: 'left' as const},
    },
  },
  {
    menuItem: (
      <DSButton variant={{style: 'destructive', size: 'small'}}>Delete</DSButton>
    ),
    dropdownMenuItem: {
      uniqueId: 'delete',
      label: 'Delete',
      onClick: () => {},
      icon: {icon: faTrashCan, side: 'left' as const},
      dangerous: true,
    },
  },
]

export function DSConsolidateToDropdownDefaultDemo() {
  const [width, setWidth] = useState(500)

  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Resize to see consolidation
        </h3>
        <div className="flex items-center gap-4">
          <label className="text-label" style={{color: 'var(--ds-text-secondary)'}}>
            Width: {width}px
          </label>
          <input
            type="range"
            min={150}
            max={600}
            value={width}
            onChange={e => setWidth(Number(e.target.value))}
          />
        </div>
        <div
          style={{
            width,
            borderColor: 'var(--ds-border-default)',
            borderWidth: 1,
            borderStyle: 'dashed',
            borderRadius: 'var(--ds-border-radius-medium)',
            padding: 8,
            overflow: 'hidden',
          }}
        >
          <DSConsolidateToDropdown
            menuItems={menuItems}
            dropdownProps={{
              variant: {style: 'tertiary', size: 'small'},
              portal: true,
            }}
          />
        </div>
      </div>
    </div>
  )
}
