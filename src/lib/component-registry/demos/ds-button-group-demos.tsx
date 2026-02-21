import DSButton from '@/design-system/DSButton/DSButton'
import DSButtonGroup from '@/design-system/DSButtonGroup/DSButtonGroup'

export function DSButtonGroupDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Horizontal (default)
        </span>
        <DSButtonGroup>
          <DSButton variant={{style: 'primary', size: 'small'}}>Save</DSButton>
          <DSButton variant={{style: 'secondary', size: 'small'}}>Cancel</DSButton>
          <DSButton variant={{style: 'tertiary', size: 'small'}}>Reset</DSButton>
        </DSButtonGroup>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Vertical
        </span>
        <DSButtonGroup direction="vertical">
          <DSButton variant={{style: 'primary', size: 'large'}}>Continue</DSButton>
          <DSButton variant={{style: 'secondary', size: 'large'}}>Go Back</DSButton>
        </DSButtonGroup>
      </div>
    </div>
  )
}
