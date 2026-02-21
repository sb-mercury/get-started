import DSExpandable from '@/design-system/DSExpandable/DSExpandable'

export function DSExpandableDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Collapsed (default)
        </span>
        <DSExpandable label="Show details">
          <p
            className="text-body"
            style={{
              color: 'var(--ds-text-default)',
            }}
          >
            This is the expandable content. It can contain any React nodes.
          </p>
        </DSExpandable>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Initially Open
        </span>
        <DSExpandable
          label="Hide details"
          expandedLabel="Hide details"
          initiallyOpen
        >
          <p
            className="text-body"
            style={{
              color: 'var(--ds-text-default)',
            }}
          >
            This expandable starts in the open state.
          </p>
        </DSExpandable>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          With Extra Label
        </span>
        <DSExpandable label="Transaction details" extraLabel="3 items">
          <p
            className="text-body"
            style={{
              color: 'var(--ds-text-default)',
            }}
          >
            The extra label disappears when expanded.
          </p>
        </DSExpandable>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Icon on Right
        </span>
        <DSExpandable label="More options" iconProps={{placement: 'right'}}>
          <p
            className="text-body"
            style={{
              color: 'var(--ds-text-default)',
            }}
          >
            The caret icon is on the right side.
          </p>
        </DSExpandable>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Disabled
        </span>
        <DSExpandable label="Cannot expand" disabled>
          <p
            className="text-body"
            style={{
              color: 'var(--ds-text-default)',
            }}
          >
            This content is hidden.
          </p>
        </DSExpandable>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Text-only content
        </span>
        <DSExpandable label="Read more">
          Wire transfers are processed within 1-3 business days. International
          transfers may take longer.
        </DSExpandable>
      </div>
    </div>
  )
}
