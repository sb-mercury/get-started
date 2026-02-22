import DSCard from '@/design-system/DSCard/DSCard'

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
    <div className="flex items-start gap-6 p-6 bg-[var(--color-bg-secondary)] rounded-lg">
      {/* Visual sample - white container with border */}
      <div
        className="w-24 h-24 flex-shrink-0 flex items-center justify-center"
        style={{
          backgroundColor: 'white',
          border: '1px solid var(--color-border)',
          borderRadius: value,
        }}
      >
        <span className="text-[var(--ds-text-secondary)] text-tiny">{value}</span>
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-title-secondary">{name}</h3>
          <code className="text-tiny bg-[var(--color-bg-tertiary)] px-2 py-1 rounded font-mono">
            {utilityClass}
          </code>
        </div>
        <p className="text-body text-[var(--ds-text-secondary)] mb-3">
          {description}
        </p>
        <div className="flex flex-wrap gap-4 text-tiny">
          <div>
            <span className="text-[var(--ds-text-tertiary)]">CSS Variable:</span>{' '}
            <code className="font-mono text-[var(--ds-text-default)]">{cssVar}</code>
          </div>
          <div>
            <span className="text-[var(--ds-text-tertiary)]">Value:</span>{' '}
            <code className="font-mono text-[var(--ds-text-default)]">{value}</code>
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
        <p className="text-body-sm text-[var(--ds-text-secondary)] mt-1">
          Use these classes from{' '}
          <code className="bg-[var(--color-bg-tertiary)] px-1 rounded">
            utilities.css
          </code>{' '}
          for border radius
        </p>
      </div>
      <div data-slot="card-content" className="ds-card-content">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="text-label-demi text-[var(--ds-text-default)] py-3 pr-4">
                  Class
                </th>
                <th className="text-label-demi text-[var(--ds-text-default)] py-3 pr-4">
                  Value
                </th>
                <th className="text-label-demi text-[var(--ds-text-default)] py-3">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {classes.map(row => (
                <tr
                  key={row.class}
                  className="border-b border-[var(--color-border)] last:border-0"
                >
                  <td className="py-3 pr-4">
                    <code className="text-body-sm font-mono bg-[var(--color-bg-secondary)] px-2 py-1 rounded">
                      {row.class}
                    </code>
                  </td>
                  <td className="py-3 pr-4 text-body-sm text-[var(--ds-text-default)]">
                    {row.value}
                  </td>
                  <td className="py-3 text-body-sm text-[var(--ds-text-secondary)]">
                    {row.description}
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
      {/* Header */}
      <div>
        <h1 className="text-title-hero mb-2">Border Radius</h1>
        <p className="text-body-lg text-[var(--ds-text-secondary)]">
          A 4-tier border radius system for visual consistency. All border radius
          values should use one of these 4 defined values.
        </p>
      </div>

      {/* The 4 Radius Values */}
      <section className="ds-page-stack">
        <h2 className="text-title-secondary mb-2">The 4 Border Radius Values</h2>
        <div className="ds-page-stack-tight">
          {radiusTokens.map(token => (
            <RadiusSample key={token.name} {...token} />
          ))}
        </div>
      </section>

      {/* Utility Class Reference */}
      <section>
        <UtilityClassReference />
      </section>

      {/* Usage Guidelines */}
      <DSCard className="ds-card bg-[var(--ds-neutral-base-100)]" noHover>
        <div data-slot="card-header" className="ds-card-header">
          <div data-slot="card-title" className="ds-card-title text-title-secondary">
            Usage Guidelines
          </div>
        </div>
        <div data-slot="card-content" className="ds-card-content space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Do's */}
            <div>
              <h3 className="text-label-demi text-[var(--ds-green-magic-600)] mb-3 flex items-center gap-2">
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
              <ul className="space-y-2 text-body text-[var(--ds-neutral-base-600)]">
                <li>
                  • Use{' '}
                  <code className="bg-[var(--ds-neutral-base-150)] px-1 rounded">
                    rounded-md
                  </code>{' '}
                  as your default choice
                </li>
                <li>
                  • Use{' '}
                  <code className="bg-[var(--ds-neutral-base-150)] px-1 rounded">
                    rounded-full
                  </code>{' '}
                  for all circular elements
                </li>
                <li>
                  • Use{' '}
                  <code className="bg-[var(--ds-neutral-base-150)] px-1 rounded">
                    rounded-sm
                  </code>{' '}
                  for compact inline elements
                </li>
                <li>• Keep consistent radii on similar components</li>
              </ul>
            </div>

            {/* Don'ts */}
            <div>
              <h3 className="text-label-demi text-[var(--ds-red-magic-600)] mb-3 flex items-center gap-2">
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
              <ul className="space-y-2 text-body text-[var(--ds-text-secondary)]">
                <li>
                  • Don't use arbitrary values like{' '}
                  <code className="bg-[var(--ds-neutral-base-150)] px-1 rounded">
                    rounded-[10px]
                  </code>
                </li>
                <li>
                  • Don't use{' '}
                  <code className="bg-[var(--ds-neutral-base-150)] px-1 rounded">
                    rounded-xl
                  </code>{' '}
                  or{' '}
                  <code className="bg-[var(--ds-neutral-base-150)] px-1 rounded">
                    rounded-2xl
                  </code>{' '}
                  — use{' '}
                  <code className="bg-[var(--ds-neutral-base-150)] px-1 rounded">
                    rounded-lg
                  </code>{' '}
                  instead
                </li>
                <li>• Don't mix different radii on similar components</li>
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--ds-border-default)]">
            <h3 className="text-label-demi mb-2">CSS Variables</h3>
            <p className="text-body text-[var(--ds-text-secondary)] mb-3">
              All border radius values are available as CSS variables in{' '}
              <code className="bg-[var(--ds-neutral-base-150)] px-1 rounded">
                src/index.css
              </code>
              :
            </p>
            <pre className="bg-[var(--ds-neutral-base-900)] text-[var(--ds-neutral-base-200)] p-4 rounded-lg text-body-sm font-mono overflow-x-auto">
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
