import DSCard from '@/design-system/DSCard/DSCard'
import DSText from '@/design-system/DSText/DSText'

interface RadiusSampleProps {
  name: string
  value: string
  utilityClass: string
  cssVar: string
  description: string
}

function RadiusSample({
  name,
  value,
  utilityClass,
  cssVar,
  description,
}: RadiusSampleProps) {
  return (
    <div className="flex items-start gap-6 p-6 ds-gallery-sample-card rounded-lg">
      <div
        className="w-24 h-24 flex-shrink-0 flex items-center justify-center"
        style={{
          backgroundColor: 'white',
          border: '1px solid var(--color-border)',
          borderRadius: value,
        }}
      >
        <DSText size="tiny" color="text-secondary">
          {value}
        </DSText>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-title-secondary">{name}</h3>
          <code className="text-tiny ds-gallery-code-inline font-mono">
            {utilityClass}
          </code>
        </div>
        <DSText size="body-default" color="text-secondary" tag="p" className="mb-3">
          {description}
        </DSText>
        <div className="flex flex-wrap gap-4 text-tiny">
          <div>
            <DSText size="tiny" color="text-tertiary">
              CSS Variable:
            </DSText>{' '}
            <code className="font-mono">{cssVar}</code>
          </div>
          <div>
            <DSText size="tiny" color="text-tertiary">
              Value:
            </DSText>{' '}
            <code className="font-mono">{value}</code>
          </div>
        </div>
      </div>
    </div>
  )
}

function UtilityClassReference() {
  const classes = [
    {class: 'rounded-sm', value: '4px', description: 'Small: compact elements'},
    {class: 'rounded-md', value: '8px', description: 'Medium: DEFAULT'},
    {class: 'rounded-lg', value: '12px', description: 'Large: large containers'},
    {
      class: 'rounded-full',
      value: '9999px',
      description: 'Round: circular elements',
    },
  ]

  return (
    <DSCard className="ds-card" noHover>
      <div data-slot="card-header" className="ds-card-header">
        <div data-slot="card-title" className="ds-card-title text-title-secondary">
          Utility Class Reference
        </div>
        <DSText
          size="body-secondary"
          color="text-secondary"
          tag="p"
          className="mt-1"
        >
          Use these classes from{' '}
          <code className="ds-gallery-code-inline">utilities.css</code> for border
          radius
        </DSText>
      </div>
      <div data-slot="card-content" className="ds-card-content">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="ds-gallery-table-row">
                <th className="text-label-demi py-3 pr-4">Class</th>
                <th className="text-label-demi py-3 pr-4">Value</th>
                <th className="text-label-demi py-3">Description</th>
              </tr>
            </thead>
            <tbody>
              {classes.map(row => (
                <tr key={row.class} className="ds-gallery-table-row">
                  <td className="py-3 pr-4">
                    <code className="text-body-sm font-mono ds-gallery-code-inline">
                      {row.class}
                    </code>
                  </td>
                  <td className="py-3 pr-4">
                    <DSText size="body-secondary">{row.value}</DSText>
                  </td>
                  <td className="py-3">
                    <DSText size="body-secondary" color="text-secondary">
                      {row.description}
                    </DSText>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DSCard>
  )
}

export function BorderRadiusGallery() {
  const radiusTokens: RadiusSampleProps[] = [
    {
      name: 'Small',
      value: '4px',
      utilityClass: 'rounded-sm',
      cssVar: '--ds-border-radius-small',
      description:
        'For compact elements like checkboxes, small badges, and inline tags',
    },
    {
      name: 'Medium',
      value: '8px',
      utilityClass: 'rounded-md',
      cssVar: '--ds-border-radius-medium',
      description:
        'DEFAULT — Most UI elements: buttons, inputs, cards, dropdowns, modals',
    },
    {
      name: 'Large',
      value: '12px',
      utilityClass: 'rounded-lg',
      cssVar: '--ds-border-radius-large',
      description:
        'Large containers only when specifically needed: large modal dialogs, feature cards',
    },
    {
      name: 'Round',
      value: '9999px',
      utilityClass: 'rounded-full',
      cssVar: '--ds-border-radius-round',
      description:
        'Circular elements: avatars, round icon buttons, pills, status indicators',
    },
  ]

  return (
    <div className="ds-page-stack-loose">
      <div>
        <h1 className="text-title-hero mb-2">Border Radius</h1>
        <DSText size="body-large" color="text-secondary" tag="p">
          A 4-tier border radius system for visual consistency. All border radius
          values should use one of these 4 defined values.
        </DSText>
      </div>

      <section className="ds-page-stack">
        <h2 className="text-title-secondary mb-2">The 4 Border Radius Values</h2>
        <div className="ds-page-stack-tight">
          {radiusTokens.map(token => (
            <RadiusSample key={token.name} {...token} />
          ))}
        </div>
      </section>

      <section>
        <UtilityClassReference />
      </section>

      <DSCard className="ds-card ds-gallery-highlight-card" noHover>
        <div data-slot="card-header" className="ds-card-header">
          <div data-slot="card-title" className="ds-card-title text-title-secondary">
            Usage Guidelines
          </div>
        </div>
        <div data-slot="card-content" className="ds-card-content space-y-6">
          <div className="ds-grid-responsive-2">
            <div>
              <h3
                className="text-label-demi mb-3 flex items-center gap-2"
                style={{color: 'var(--ds-green-magic-600)'}}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Do
              </h3>
              <ul className="space-y-2">
                <DSText size="body-default" color="text-secondary" tag="li">
                  • Use <code className="ds-gallery-code-inline">rounded-md</code> as
                  your default choice
                </DSText>
                <DSText size="body-default" color="text-secondary" tag="li">
                  • Use <code className="ds-gallery-code-inline">rounded-full</code>{' '}
                  for all circular elements
                </DSText>
                <DSText size="body-default" color="text-secondary" tag="li">
                  • Use <code className="ds-gallery-code-inline">rounded-sm</code>{' '}
                  for compact inline elements
                </DSText>
                <DSText size="body-default" color="text-secondary" tag="li">
                  • Keep consistent radii on similar components
                </DSText>
              </ul>
            </div>

            <div>
              <h3
                className="text-label-demi mb-3 flex items-center gap-2"
                style={{color: 'var(--ds-red-magic-600)'}}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                Don't
              </h3>
              <ul className="space-y-2">
                <DSText size="body-default" color="text-secondary" tag="li">
                  • Don't use arbitrary values like{' '}
                  <code className="ds-gallery-code-inline">
                    {`rounded-${'[10px]'}`}
                  </code>
                </DSText>
                <DSText size="body-default" color="text-secondary" tag="li">
                  • Don't use{' '}
                  <code className="ds-gallery-code-inline">rounded-xl</code> or{' '}
                  <code className="ds-gallery-code-inline">rounded-2xl</code> — use{' '}
                  <code className="ds-gallery-code-inline">rounded-lg</code> instead
                </DSText>
                <DSText size="body-default" color="text-secondary" tag="li">
                  • Don't mix different radii on similar components
                </DSText>
              </ul>
            </div>
          </div>

          <div
            className="pt-4"
            style={{borderTop: '1px solid var(--ds-border-default)'}}
          >
            <h3 className="text-label-demi mb-2">CSS Variables</h3>
            <DSText
              size="body-default"
              color="text-secondary"
              tag="p"
              className="mb-3"
            >
              All border radius values are available as CSS variables in{' '}
              <code className="ds-gallery-code-inline">src/index.css</code>:
            </DSText>
            <pre className="ds-gallery-code-block-dark text-body-sm font-mono overflow-x-auto">
              {`--radius-sm: 4px;     /* Small */
--radius-md: 8px;     /* Medium - DEFAULT */
--radius-lg: 12px;    /* Large */
--radius-full: 9999px; /* Round */

/* Alias for shadcn/ui compatibility */
--radius: 8px;`}
            </pre>
          </div>
        </div>
      </DSCard>
    </div>
  )
}
