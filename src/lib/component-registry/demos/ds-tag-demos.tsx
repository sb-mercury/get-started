import DSTag from '@/design-system/DSTag/DSTag'

export function DSTagDefaultDemo() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Default
        </span>
        <div className="flex gap-2">
          <DSTag>Technology</DSTag>
          <DSTag>Finance</DSTag>
          <DSTag>Design</DSTag>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Clickable
        </span>
        <div className="flex gap-2">
          <DSTag onClick={() => {}}>Click me</DSTag>
          <DSTag onClick={() => {}}>Also clickable</DSTag>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Removable
        </span>
        <div className="flex gap-2">
          <DSTag onRemove={() => {}}>Removable</DSTag>
          <DSTag onRemove={() => {}}>Also removable</DSTag>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Clickable + Removable
        </span>
        <div className="flex gap-2">
          <DSTag onClick={() => {}} onRemove={() => {}}>
            Interactive
          </DSTag>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Disabled
        </span>
        <div className="flex gap-2">
          <DSTag disabled>Disabled</DSTag>
          <DSTag disabled onClick={() => {}}>
            Disabled clickable
          </DSTag>
          <DSTag disabled onRemove={() => {}}>
            Disabled removable
          </DSTag>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Truncated Text
        </span>
        <div className="flex gap-2">
          <DSTag
            title="This is a very long tag label that will be truncated"
            onRemove={() => {}}
          >
            This is a very long tag label that will be truncated
          </DSTag>
        </div>
      </div>
    </div>
  )
}
