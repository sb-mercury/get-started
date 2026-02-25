import DSLink from '@/design-system/DSLink/DSLink'
import {faArrowUpRight} from '@fortawesome/pro-solid-svg-icons'
import type {ReactNode} from 'react'

function DemoRow({title, children}: {title: string; children: ReactNode}) {
  return (
    <div className="flex items-center justify-between" style={{gap: 16}}>
      <span className="text-label" style={{color: 'var(--ds-text-tertiary)'}}>
        {title}
      </span>
      <div className="flex items-center" style={{gap: 12}}>
        {children}
      </div>
    </div>
  )
}

export function DSLinkAllStatesDemo() {
  return (
    <div className="flex flex-col" style={{gap: 16}}>
      <DemoRow title="Primary / Default">
        <DSLink
          href="#"
          variant="primary"
          size="default"
          icon={{
            definition: faArrowUpRight,
            position: 'right',
          }}
        >
          Link Label
        </DSLink>
      </DemoRow>

      <DemoRow title="Primary / Hovered">
        <DSLink
          href="#"
          variant="primary"
          size="default"
          hover
          icon={{
            definition: faArrowUpRight,
            position: 'right',
          }}
        >
          Link Label
        </DSLink>
      </DemoRow>

      <DemoRow title="Secondary / Default">
        <DSLink
          href="#"
          variant="secondary"
          size="default"
          icon={{
            definition: faArrowUpRight,
            position: 'right',
          }}
        >
          Link Label
        </DSLink>
      </DemoRow>

      <DemoRow title="Secondary / Hovered">
        <DSLink
          href="#"
          variant="secondary"
          size="default"
          hover
          icon={{
            definition: faArrowUpRight,
            position: 'right',
          }}
        >
          Link Label
        </DSLink>
      </DemoRow>

      <DemoRow title="Secondary / Left icon">
        <DSLink
          href="#"
          variant="secondary"
          size="default"
          icon={{
            definition: faArrowUpRight,
            position: 'left',
          }}
        >
          Link Label
        </DSLink>
      </DemoRow>

      <DemoRow title="Small size / Primary">
        <DSLink
          href="#"
          variant="primary"
          size="small"
          icon={{
            definition: faArrowUpRight,
            position: 'right',
          }}
        >
          Link Label
        </DSLink>
      </DemoRow>

      <DemoRow title="Custom (inherit color)">
        <span style={{color: 'var(--ds-text-secondary)'}}>
          <DSLink href="#" underline="always">
            Link Label
          </DSLink>
        </span>
      </DemoRow>

      <DemoRow title="New tab">
        <DSLink
          href="#"
          variant="primary"
          size="default"
          newTab
          icon={{
            definition: faArrowUpRight,
            position: 'right',
          }}
        >
          External Link
        </DSLink>
      </DemoRow>
    </div>
  )
}
