import DSButton from '@/design-system/DSButton/DSButton'
import {faCircle} from '@fortawesome/pro-regular-svg-icons'
import {faEllipsis} from '@fortawesome/pro-solid-svg-icons'

export function DSButtonSmallDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      {/* Primary - Small */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Primary
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'primary', size: 'small'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'primary',
              size: 'small',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'primary',
              size: 'small',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'primary',
              size: 'small',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'primary', size: 'small'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'primary', size: 'small'}} disabled>
            Label
          </DSButton>
        </div>
      </div>

      {/* Secondary - Small */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Secondary
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'secondary', size: 'small'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'secondary', size: 'small'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'secondary', size: 'small'}} disabled>
            Label
          </DSButton>
        </div>
      </div>

      {/* Tertiary - Small */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Tertiary
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'tertiary', size: 'small'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'tertiary', size: 'small'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'tertiary', size: 'small'}} disabled>
            Label
          </DSButton>
        </div>
      </div>

      {/* Destructive - Small */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Destructive
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'destructive', size: 'small'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'destructive',
              size: 'small',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'destructive',
              size: 'small',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'destructive',
              size: 'small',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'destructive', size: 'small'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'destructive', size: 'small'}} disabled>
            Label
          </DSButton>
        </div>
      </div>

      {/* Floating - Small (shown on dark background) */}
      <div
        className="flex flex-col gap-3 p-4 rounded-md -mx-2"
        style={{backgroundColor: 'var(--ds-background-inverted)'}}
      >
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-title)'}}>
          Floating (on dark background)
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'floating', size: 'small'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'floating',
              size: 'small',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'floating',
              size: 'small',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'floating',
              size: 'small',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'floating', size: 'small'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'floating', size: 'small'}} disabled>
            Label
          </DSButton>
        </div>
      </div>
    </div>
  )
}

export function DSButtonLargeDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      {/* Primary - Large */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Primary
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'primary', size: 'large'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'primary',
              size: 'large',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'primary',
              size: 'large',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'primary',
              size: 'large',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'primary', size: 'large'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'primary', size: 'large'}} disabled>
            Label
          </DSButton>
        </div>
      </div>

      {/* Secondary - Large */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Secondary
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'secondary', size: 'large'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'large',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'large',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'secondary',
              size: 'large',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'secondary', size: 'large'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'secondary', size: 'large'}} disabled>
            Label
          </DSButton>
        </div>
      </div>

      {/* Tertiary - Large */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Tertiary
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'tertiary', size: 'large'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'large',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'large',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'large',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'tertiary', size: 'large'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'tertiary', size: 'large'}} disabled>
            Label
          </DSButton>
        </div>
      </div>

      {/* Destructive - Large */}
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Destructive
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'destructive', size: 'large'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'destructive',
              size: 'large',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'destructive',
              size: 'large',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'destructive',
              size: 'large',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'destructive', size: 'large'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'destructive', size: 'large'}} disabled>
            Label
          </DSButton>
        </div>
      </div>

      {/* Floating - Large (shown on dark background) */}
      <div
        className="flex flex-col gap-3 p-4 rounded-md -mx-2"
        style={{backgroundColor: 'var(--ds-background-inverted)'}}
      >
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-title)'}}>
          Floating (on dark background)
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <DSButton variant={{style: 'floating', size: 'large'}}>Label</DSButton>
          <DSButton
            variant={{
              style: 'floating',
              size: 'large',
              icon: {icon: faCircle, side: 'left'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'floating',
              size: 'large',
              icon: {icon: faCircle, side: 'right'},
            }}
          >
            Label
          </DSButton>
          <DSButton
            variant={{
              style: 'floating',
              size: 'large',
              icon: {icon: faEllipsis, side: 'center'},
            }}
            aria-label="More options"
          >
            More options
          </DSButton>
          <DSButton variant={{style: 'floating', size: 'large'}} loading>
            Label
          </DSButton>
          <DSButton variant={{style: 'floating', size: 'large'}} disabled>
            Label
          </DSButton>
        </div>
      </div>
    </div>
  )
}

export const dsButtonVariantComponents: Record<
  string,
  React.ComponentType<unknown>
> = {
  'Small Variants': DSButtonSmallDemo,
  'Large Variants': DSButtonLargeDemo,
}
