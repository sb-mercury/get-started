import DSIconList from '@/design-system/DSIconList/DSIconList'
import {
  faCircleCheck,
  faDollarSign,
  faShield,
} from '@fortawesome/pro-solid-svg-icons'

export function DSIconListDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Small (default)
        </span>
        <DSIconList
          listItems={[
            {
              id: '1',
              icon: faCircleCheck,
              content: 'FDIC insured deposits',
              color: 'icon-success',
            },
            {
              id: '2',
              icon: faShield,
              content: 'No monthly fees',
              color: 'icon-primary',
            },
            {
              id: '3',
              icon: faDollarSign,
              content: 'Free wire transfers',
              color: 'icon-primary',
            },
          ]}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Large
        </span>
        <DSIconList
          size="large"
          listItems={[
            {
              id: '1',
              icon: faCircleCheck,
              content: 'FDIC insured deposits',
              color: 'icon-success',
            },
            {
              id: '2',
              icon: faShield,
              content: 'No monthly fees',
              color: 'icon-primary',
            },
            {
              id: '3',
              icon: faDollarSign,
              content: 'Free wire transfers',
              color: 'icon-primary',
            },
          ]}
        />
      </div>
    </div>
  )
}
