import DSTagInput from '@/design-system/DSTagInput/DSTagInput'
import {useState} from 'react'

const FRUIT_SUGGESTIONS = [
  'Apple',
  'Banana',
  'Cherry',
  'Date',
  'Elderberry',
  'Fig',
  'Grape',
  'Honeydew',
  'Kiwi',
  'Lemon',
  'Mango',
  'Nectarine',
  'Orange',
  'Papaya',
]

export function DSTagInputDefaultDemo() {
  return (
    <div className="flex flex-col gap-8 p-6" style={{maxWidth: 480}}>
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Basic
        </span>
        <DSTagInput
          label="Tags"
          placeholder="Type and press Enter..."
          initialTags={['Design', 'Engineering']}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          With Suggestions
        </span>
        <DSTagInput
          label="Fruits"
          placeholder="Search fruits..."
          suggestions={FRUIT_SUGGESTIONS}
          initialTags={['Apple', 'Banana']}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Select Best Match
        </span>
        <DSTagInput
          label="Categories"
          placeholder="Start typing..."
          suggestions={FRUIT_SUGGESTIONS}
          defaultAction="selectBestMatch"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Suggestions Only (no new tags)
        </span>
        <DSTagInput
          label="Allowed Fruits"
          placeholder="Select from list..."
          suggestions={FRUIT_SUGGESTIONS}
          disableAddingNewTags
        />
      </div>
    </div>
  )
}

export function DSTagInputControlledDemo() {
  const [tags, setTags] = useState<string[]>(['React', 'TypeScript'])

  return (
    <div className="flex flex-col gap-4 p-6" style={{maxWidth: 480}}>
      <DSTagInput
        label="Technologies"
        placeholder="Add technology..."
        selectedTags={tags}
        onSelectedTagsChange={setTags}
        suggestions={[
          'React',
          'TypeScript',
          'JavaScript',
          'Python',
          'Rust',
          'Go',
          'Swift',
        ]}
      />
      <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
        Selected: {tags.join(', ') || 'none'}
      </span>
    </div>
  )
}

export function DSTagInputStatesDemo() {
  return (
    <div className="flex flex-col gap-8 p-6" style={{maxWidth: 480}}>
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          With Help Text
        </span>
        <DSTagInput
          label="Recipients"
          placeholder="Add email addresses..."
          helpText="Press Enter or comma to add each tag"
          enableCommaSeparatedPaste
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Error State
        </span>
        <DSTagInput
          label="Tags"
          placeholder="Type something..."
          errorMessage="At least one tag is required"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Disabled
        </span>
        <DSTagInput
          label="Locked Tags"
          initialTags={['Readonly', 'Locked']}
          disabled
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          With Validation
        </span>
        <DSTagInput
          label="Emails"
          placeholder="Enter email addresses..."
          validate={val => (val.includes('@') ? null : 'Must be a valid email')}
          enableCommaSeparatedPaste
        />
      </div>
    </div>
  )
}
