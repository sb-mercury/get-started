import DSCheckbox from '@/design-system/DSCheckbox/DSCheckbox'
import DSCheckboxGroup from '@/design-system/DSCheckboxGroup/DSCheckboxGroup'
import DSCheckboxGroupWithHeader from '@/design-system/DSCheckboxGroup/Variants/DSCheckboxGroupWithHeader/DSCheckboxGroupWithHeader'
import {useState} from 'react'

type Fruit = 'apple' | 'banana' | 'cherry' | 'date'

const fruitOptions: Record<Fruit, string> = {
  apple: 'Apple',
  banana: 'Banana',
  cherry: 'Cherry',
  date: 'Date',
}

export function DSCheckboxGroupDefaultDemo() {
  const [selected, setSelected] = useState<Set<Fruit>>(new Set(['apple']))

  return (
    <div className="flex flex-col gap-8 p-6" style={{maxWidth: 360}}>
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Default (Column)
        </span>
        <DSCheckboxGroup<Fruit>
          groupLabel="Fruits"
          options={fruitOptions}
          selected={selected}
          onChange={setSelected}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Block Style (Row)
        </span>
        <DSCheckboxGroup<Fruit>
          groupLabel="Fruits"
          options={fruitOptions}
          selected={selected}
          onChange={setSelected}
          checkboxStyle="block"
          layout="row"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Selection Limit (max 2)
        </span>
        <DSCheckboxGroup<Fruit>
          groupLabel="Pick up to 2"
          options={fruitOptions}
          selected={selected}
          onChange={setSelected}
          selectionLimit={2}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Error State
        </span>
        <DSCheckboxGroup<Fruit>
          groupLabel="Required"
          options={fruitOptions}
          selected={new Set()}
          onChange={() => {}}
          errorMessage="Please select at least one option"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Disabled
        </span>
        <DSCheckboxGroup<Fruit>
          groupLabel="Locked"
          options={fruitOptions}
          selected={new Set(['apple', 'cherry'])}
          onChange={() => {}}
          disabled
        />
      </div>
    </div>
  )
}

export function DSCheckboxGroupWithHeaderDemo() {
  const [values, setValues] = useState([true, false, true, false])
  const labels = ['Apple', 'Banana', 'Cherry', 'Date']

  const toggle = (index: number) => {
    setValues(prev => prev.map((v, i) => (i === index ? !v : v)))
  }

  return (
    <div className="flex flex-col gap-8 p-6" style={{maxWidth: 360}}>
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          With Header Controls
        </span>
        <DSCheckboxGroupWithHeader
          groupName="Fruits"
          showControls
          checkboxValues={values}
          selectAll={() => setValues(values.map(() => true))}
          deselectAll={() => setValues(values.map(() => false))}
          invertSelection={() => setValues(values.map(v => !v))}
        >
          {labels.map((label, i) => (
            <DSCheckbox
              key={label}
              label={{content: label}}
              checked={values[i]}
              onClick={() => toggle(i)}
            />
          ))}
        </DSCheckboxGroupWithHeader>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Without Controls
        </span>
        <DSCheckboxGroupWithHeader groupName="Notifications" showControls={false}>
          <DSCheckbox label={{content: 'Email'}} checked />
          <DSCheckbox label={{content: 'SMS'}} />
          <DSCheckbox label={{content: 'Push'}} checked />
        </DSCheckboxGroupWithHeader>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Block Style
        </span>
        <DSCheckboxGroupWithHeader
          groupName="Preferences"
          showControls={false}
          checkboxStyle="block"
        >
          <DSCheckbox label={{content: 'Dark mode'}} checkboxStyle="block" checked />
          <DSCheckbox label={{content: 'Compact view'}} checkboxStyle="block" />
        </DSCheckboxGroupWithHeader>
      </div>
    </div>
  )
}
