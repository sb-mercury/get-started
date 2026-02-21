import DSText from '@/design-system/DSText/DSText'
import type {DSTextColorName, DSTextSize} from '@/design-system/DSText/DSText'
import DSDefaultInputError from '@/design-system/shared/DSDefaultInputError/DSDefaultInputError'
import DSInputLabel from '@/design-system/shared/DSInputLabel/DSInputLabel'

// ============================================================================
// DSText Demo Components
// ============================================================================

const allSizes: DSTextSize[] = [
  'title-hero',
  'title-main',
  'title-secondary',
  'title-minor',
  'title-eyebrow',
  'body-large',
  'body-large-demi',
  'body-default',
  'body-default-demi',
  'body-secondary',
  'body-secondary-demi',
  'label',
  'label-demi',
  'tiny',
  'tiny-demi',
  'cent',
  'micro',
  'micro-demi',
]

const textColors: DSTextColorName[] = [
  'text-default',
  'text-secondary',
  'text-tertiary',
  'text-emphasized',
  'text-disabled',
  'text-placeholder',
  'text-title',
  'text-error',
  'text-destructive',
  'text-warning',
  'text-success',
  'text-link',
  'text-on-primary',
  'text-on-secondary',
  'text-on-inverted',
]

export function DSTextDefaultDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Sizes
        </h3>
        <div className="flex flex-col gap-2">
          {allSizes.slice(0, 8).map(size => (
            <DSText key={size} size={size}>
              {size}
            </DSText>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          Modifiers
        </h3>
        <div className="flex flex-col gap-2">
          <DSText size="body-default" bold>
            Bold (demi weight)
          </DSText>
          <DSText size="body-default" italic>
            Italic
          </DSText>
          <DSText size="body-default" underline>
            Underline
          </DSText>
          <div style={{width: 200}}>
            <DSText size="body-default" ellipsis>
              Ellipsis truncation on a very long line of text that overflows
            </DSText>
          </div>
        </div>
      </div>
    </div>
  )
}

export function DSTextAllSizesDemo() {
  return (
    <div className="flex flex-col gap-2">
      {allSizes.map(size => (
        <div key={size} className="flex items-baseline gap-4">
          <span
            className="text-tiny"
            style={{
              color: 'var(--ds-text-tertiary)',
              width: 160,
              flexShrink: 0,
            }}
          >
            {size}
          </span>
          <DSText size={size}>The quick brown fox</DSText>
        </div>
      ))}
    </div>
  )
}

export function DSTextColorsDemo() {
  return (
    <div
      className="flex flex-col gap-2 p-4 rounded-md"
      style={{backgroundColor: 'var(--ds-background-default)'}}
    >
      {textColors.map(color => (
        <div key={color} className="flex items-center gap-4">
          <span
            className="text-tiny"
            style={{
              color: 'var(--ds-text-tertiary)',
              width: 160,
              flexShrink: 0,
            }}
          >
            {color}
          </span>
          <DSText
            size="body-default"
            color={color}
            style={
              color === 'text-on-primary'
                ? {
                    backgroundColor: 'var(--ds-background-primary)',
                    padding: '2px 8px',
                    borderRadius: 4,
                  }
                : color === 'text-on-inverted'
                  ? {
                      backgroundColor: 'var(--ds-background-inverted)',
                      padding: '2px 8px',
                      borderRadius: 4,
                    }
                  : undefined
            }
          >
            Sample text
          </DSText>
        </div>
      ))}
    </div>
  )
}

export function DSTextModifiersDemo() {
  return (
    <div className="flex flex-col gap-4">
      <DSText size="body-default" bold>
        Bold (demi weight 480)
      </DSText>
      <DSText size="body-default" italic>
        Italic text
      </DSText>
      <DSText size="body-default" underline>
        Underlined text
      </DSText>
      <DSText size="body-default" bold italic>
        Bold + Italic combined
      </DSText>
      <div style={{width: 250}}>
        <DSText size="body-default" ellipsis>
          Ellipsis truncation — this text is intentionally long so it gets cut off
          with an ellipsis character at the end of the container
        </DSText>
      </div>
    </div>
  )
}

export function DSTextCustomTagsDemo() {
  return (
    <div className="flex flex-col gap-4">
      <DSText size="title-main" tag="h1">
        h1 — Page title
      </DSText>
      <DSText size="title-secondary" tag="h2">
        h2 — Section heading
      </DSText>
      <DSText size="body-default" tag="p">
        p — Body paragraph text rendered as a block element.
      </DSText>
      <DSText size="label" tag="label">
        label — Form label element
      </DSText>
      <DSText size="tiny" tag="span">
        span — Inline element (default)
      </DSText>
    </div>
  )
}

export const dsTextVariantComponents: Record<string, React.ComponentType> = {
  Default: DSTextDefaultDemo,
  'All Sizes': DSTextAllSizesDemo,
  Colors: DSTextColorsDemo,
  Modifiers: DSTextModifiersDemo,
  'Custom Tags': DSTextCustomTagsDemo,
}

// ============================================================================
// DSInputLabel Demo Components
// ============================================================================

export function DSInputLabelDefaultDemo() {
  return (
    <div
      className="flex flex-col gap-4 p-4 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{color: 'var(--ds-text-default)'}}>
          States
        </h3>
        <div className="flex flex-col gap-4" style={{width: 256}}>
          <DSInputLabel label="Default label" htmlFor={undefined} />
          <DSInputLabel label="Error label" htmlFor={undefined} error />
          <DSInputLabel label="Disabled label" htmlFor={undefined} disabled />
        </div>
      </div>
    </div>
  )
}

export function DSInputLabelNormalDemo() {
  return (
    <div style={{width: 256}}>
      <DSInputLabel label="Email address" htmlFor={undefined} />
    </div>
  )
}

export function DSInputLabelErrorDemo() {
  return (
    <div style={{width: 256}}>
      <DSInputLabel label="Email address" htmlFor={undefined} error />
    </div>
  )
}

export function DSInputLabelDisabledDemo() {
  return (
    <div style={{width: 256}}>
      <DSInputLabel label="Email address" htmlFor={undefined} disabled />
    </div>
  )
}

export const dsInputLabelVariantComponents: Record<string, React.ComponentType> = {
  Default: DSInputLabelNormalDemo,
  'Error State': DSInputLabelErrorDemo,
  Disabled: DSInputLabelDisabledDemo,
}

// ============================================================================
// DSDefaultInputError Demo Components
// ============================================================================

export function DSDefaultInputErrorDefaultDemo() {
  return (
    <div
      className="flex flex-col gap-4 p-4 rounded-md border"
      style={{borderColor: 'var(--ds-border-emphasized)'}}
    >
      <div style={{width: 256}}>
        <DSDefaultInputError id="demo-error-1">
          This field is required
        </DSDefaultInputError>
      </div>
      <div style={{width: 256}}>
        <DSDefaultInputError id="demo-error-2">
          Please enter a valid email address
        </DSDefaultInputError>
      </div>
    </div>
  )
}

export function DSDefaultInputErrorSingleDemo() {
  return (
    <div style={{width: 256}}>
      <DSDefaultInputError id="demo-error-single">
        This field is required
      </DSDefaultInputError>
    </div>
  )
}

export const dsDefaultInputErrorVariantComponents: Record<
  string,
  React.ComponentType
> = {
  Default: DSDefaultInputErrorSingleDemo,
  'Multiple Errors': DSDefaultInputErrorDefaultDemo,
}
