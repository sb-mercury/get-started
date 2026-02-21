import DSCard from '@/design-system/DSCard/DSCard'

export function DSCardDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Shadow (default)
        </span>
        <DSCard>
          <div className="p-6">
            <span className="text-body-demi">Shadow Card</span>
            <p
              className="text-body"
              style={{
                color: 'var(--ds-text-secondary)',
              }}
            >
              Default card with L1 shadow. Hovers to L2.
            </p>
          </div>
        </DSCard>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Border
        </span>
        <DSCard shadow={false} border>
          <div className="p-6">
            <span className="text-body-demi">Border Card</span>
            <p
              className="text-body"
              style={{
                color: 'var(--ds-text-secondary)',
              }}
            >
              Card with border instead of shadow.
            </p>
          </div>
        </DSCard>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Transparent Background
        </span>
        <DSCard shadow={false} border transparentBackground>
          <div className="p-6">
            <span className="text-body-demi">Transparent</span>
            <p
              className="text-body"
              style={{
                color: 'var(--ds-text-secondary)',
              }}
            >
              No background color applied.
            </p>
          </div>
        </DSCard>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Button Card (clickable)
        </span>
        <DSCard
          onClick={() => {
            /* noop */
          }}
        >
          <div className="p-6">
            <span className="text-body-demi">Clickable Card</span>
            <p
              className="text-body"
              style={{
                color: 'var(--ds-text-secondary)',
              }}
            >
              Renders as a button element.
            </p>
          </div>
        </DSCard>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Medium Border Radius
        </span>
        <DSCard borderRadius="medium">
          <div className="p-6">
            <span className="text-body-demi">Medium Radius</span>
            <p
              className="text-body"
              style={{
                color: 'var(--ds-text-secondary)',
              }}
            >
              Uses medium (8px) border radius.
            </p>
          </div>
        </DSCard>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          No Hover
        </span>
        <DSCard noHover>
          <div className="p-6">
            <span className="text-body-demi">No Hover Effect</span>
            <p
              className="text-body"
              style={{
                color: 'var(--ds-text-secondary)',
              }}
            >
              Shadow stays at L1 on hover.
            </p>
          </div>
        </DSCard>
      </div>
    </div>
  )
}
