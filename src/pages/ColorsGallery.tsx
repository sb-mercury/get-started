import DSCard from '@/design-system/DSCard/DSCard'
import aura from '@/design-system/tokens/colors/aura'
import type {TDSAuraColorName} from '@/design-system/tokens/colors/aura'
import {useEffect, useMemo, useState} from 'react'
import {useLocation} from 'react-router-dom'

const COLOR_FAMILIES = [
  'neutral',
  'purple',
  'beige',
  'blue',
  'red',
  'orange',
  'green',
] as const

type ColorFamily = (typeof COLOR_FAMILIES)[number]
type ColorSeries = 'base' | 'magic'

/**
 * Group flat aura keys like 'neutral-base-700' into
 * { neutral: { base: { '700': '#363644' }, magic: { ... } } }
 *
 * Alpha tokens (keys containing '-alpha-') are excluded from
 * the foundational grid.
 */
function groupAuraTokens() {
  const grouped: Record<string, Record<string, Record<string, string>>> = {}

  for (const [key, hex] of Object.entries(aura)) {
    if (key.includes('-alpha-')) {
      continue
    }

    const match = key.match(
      /^(neutral|purple|beige|blue|red|orange|green)-(base|magic)-(.+)$/,
    )
    if (!match) {
      continue
    }

    const [, family, series, shade] = match
    grouped[family] ??= {}
    grouped[family][series] ??= {}
    grouped[family][series][shade] = hex
  }

  return grouped
}

const groupedColors = groupAuraTokens()

interface ColorSwatchProps {
  color: string
  name: string
  cssVar?: string
}

function rgbToHex(color: string): string | null {
  const rgbMatch = color
    .replace(/\s+/g, '')
    .match(/^rgba?\((\d{1,3}),(\d{1,3}),(\d{1,3})(?:,([0-9.]+))?\)$/i)
  if (!rgbMatch) {
    return null
  }

  const r = Number(rgbMatch[1])
  const g = Number(rgbMatch[2])
  const b = Number(rgbMatch[3])
  if ([r, g, b].some(n => Number.isNaN(n) || n < 0 || n > 255)) {
    return null
  }

  const to2 = (n: number) => n.toString(16).padStart(2, '0')
  return `#${to2(r)}${to2(g)}${to2(b)}`.toLowerCase()
}

function useResolvedCssColor(cssVarName?: string) {
  const [hex, setHex] = useState<string | null>(null)

  const cssVar = useMemo(() => {
    if (!cssVarName) {
      return null
    }
    return cssVarName.startsWith('--') ? cssVarName : `--${cssVarName}`
  }, [cssVarName])

  useEffect(() => {
    if (!cssVar) {
      return
    }

    const resolve = () => {
      const el = document.createElement('span')
      el.style.color = `var(${cssVar})`
      el.style.position = 'absolute'
      el.style.left = '-9999px'
      el.style.top = '-9999px'
      document.body.appendChild(el)

      const computed = getComputedStyle(el).color
      document.body.removeChild(el)
      setHex(rgbToHex(computed))
    }

    resolve()

    // Re-resolve when theme toggles (e.g. .dark class changes)
    const root = document.documentElement
    const observer = new MutationObserver(resolve)
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    })

    return () => observer.disconnect()
  }, [cssVar])

  return hex
}

function ColorSwatch({color, name, cssVar}: ColorSwatchProps) {
  const getContrastColor = (hex: string) => {
    // Simple contrast check - if color is light, use dark text
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    return {textColor: brightness > 128 ? '#000' : '#fff', brightness}
  }

  const contrast = getContrastColor(color)

  return (
    <div className="space-y-2">
      <div className="ds-color-swatch" style={{backgroundColor: color}}>
        <span
          className="text-xs font-medium px-2 py-1 rounded-md"
          style={{
            color: contrast.textColor,
            backgroundColor:
              contrast.brightness > 128
                ? 'rgba(0,0,0,0.1)'
                : 'rgba(255,255,255,0.2)',
          }}
        >
          {color.toUpperCase()}
        </span>
      </div>
      <div>
        <div
          className="text-label-demi"
          style={{color: 'var(--ds-neutral-base-700)'}}
        >
          {name}
        </div>
        {cssVar && (
          <div
            className="text-tiny font-mono mt-1"
            style={{color: 'var(--ds-neutral-base-500)'}}
          >
            {cssVar}
          </div>
        )}
        <div
          className="text-tiny font-mono"
          style={{color: 'var(--ds-neutral-base-500)'}}
        >
          {color.toUpperCase()}
        </div>
      </div>
    </div>
  )
}

function SemanticColorSwatch({
  name,
  cssVar,
  value,
}: {
  name: string
  cssVar: string
  value: string
}) {
  const hex = useResolvedCssColor(cssVar)

  return (
    <div className="space-y-2">
      <div
        className="w-full h-20 rounded-md border"
        style={{borderColor: 'var(--ds-border-default)', backgroundColor: value}}
      />
      <div>
        <div
          className="text-label-demi"
          style={{color: 'var(--ds-neutral-base-700)'}}
        >
          {name}
        </div>
        <div
          className="text-tiny font-mono mt-1"
          style={{color: 'var(--ds-neutral-base-500)'}}
        >
          {cssVar}
        </div>
        <div
          className="text-tiny font-mono"
          style={{color: 'var(--ds-neutral-base-500)'}}
        >
          {hex ? hex.toUpperCase() : '—'}
        </div>
      </div>
    </div>
  )
}

function ColorFamilySection({
  family,
  series,
}: {
  family: ColorFamily
  series: ColorSeries
}) {
  const familyColors = groupedColors[family]?.[series] ?? {}
  const familyName = family.charAt(0).toUpperCase() + family.slice(1)
  const seriesName = series === 'magic' ? 'Magic' : 'Base'

  const colorEntries = Object.entries(familyColors)

  return (
    <DSCard className="ds-card" noHover>
      <div data-slot="card-header" className="ds-card-header">
        <div data-slot="card-title" className="ds-card-title text-title-secondary">
          {familyName} {seriesName}
        </div>
        <p
          className="text-body-sm mt-1"
          style={{color: 'var(--ds-neutral-base-600)'}}
        >
          {series === 'magic'
            ? 'Curated variations for interactive elements and accents'
            : 'Comprehensive gradient from light to dark'}
        </p>
      </div>
      <div data-slot="card-content" className="ds-card-content">
        <div className="ds-color-grid-full">
          {colorEntries.map(([shade, color]) => (
            <ColorSwatch
              key={`${family}-${series}-${shade}`}
              color={color}
              name={shade}
              cssVar={
                `--ds-${family}-${series}-${shade}` as `--ds-${TDSAuraColorName}`
              }
            />
          ))}
        </div>
      </div>
    </DSCard>
  )
}

function SemanticColorsSection() {
  const semanticColors = [
    {
      category: 'Primary Colors',
      description: 'Purple Magic series for primary actions and brand elements',
      colors: [
        {
          name: 'Primary',
          cssVar: '--ds-purple-magic-600',
          value: 'var(--ds-purple-magic-600)',
        },
        {
          name: 'Primary Hover',
          cssVar: '--ds-purple-magic-700',
          value: 'var(--ds-purple-magic-700)',
        },
        {
          name: 'Primary Light',
          cssVar: '--ds-purple-magic-400',
          value: 'var(--ds-purple-magic-400)',
        },
        {
          name: 'Primary Dark',
          cssVar: '--ds-purple-magic-800',
          value: 'var(--ds-purple-magic-800)',
        },
      ],
    },
    {
      category: 'Status Colors',
      description: 'Semantic colors for status indicators',
      colors: [
        {
          name: 'Success',
          cssVar: '--ds-green-magic-600',
          value: 'var(--ds-green-magic-600)',
        },
        {
          name: 'Warning',
          cssVar: '--ds-orange-magic-600',
          value: 'var(--ds-orange-magic-600)',
        },
        {
          name: 'Error',
          cssVar: '--ds-red-magic-600',
          value: 'var(--ds-red-magic-600)',
        },
        {
          name: 'Info',
          cssVar: '--ds-blue-magic-600',
          value: 'var(--ds-blue-magic-600)',
        },
      ],
    },

    // ---- Text tokens ----
    {
      category: 'Text Colors',
      description: 'Core text tokens for general content',
      colors: [
        {name: 'Title', cssVar: '--ds-text-title', value: 'var(--ds-text-title)'},
        {
          name: 'Emphasized',
          cssVar: '--ds-text-emphasized',
          value: 'var(--ds-text-emphasized)',
        },
        {
          name: 'Default',
          cssVar: '--ds-text-default',
          value: 'var(--ds-text-default)',
        },
        {
          name: 'Secondary',
          cssVar: '--ds-text-secondary',
          value: 'var(--ds-text-secondary)',
        },
        {
          name: 'Tertiary',
          cssVar: '--ds-text-tertiary',
          value: 'var(--ds-text-tertiary)',
        },
        {
          name: 'Disabled',
          cssVar: '--ds-text-disabled',
          value: 'var(--ds-text-disabled)',
        },
        {
          name: 'Placeholder',
          cssVar: '--ds-text-placeholder',
          value: 'var(--ds-text-placeholder)',
        },
      ],
    },
    {
      category: 'Status & Semantic Text',
      description: 'Text colors for status and interactive states',
      colors: [
        {
          name: 'Focused',
          cssVar: '--ds-text-focused',
          value: 'var(--ds-text-focused)',
        },
        {name: 'Error', cssVar: '--ds-text-error', value: 'var(--ds-text-error)'},
        {
          name: 'Destructive',
          cssVar: '--ds-text-destructive',
          value: 'var(--ds-text-destructive)',
        },
        {
          name: 'Warning',
          cssVar: '--ds-text-warning',
          value: 'var(--ds-text-warning)',
        },
        {
          name: 'Success',
          cssVar: '--ds-text-success',
          value: 'var(--ds-text-success)',
        },
      ],
    },
    {
      category: 'Link Text',
      description: 'Text colors for hyperlinks',
      colors: [
        {name: 'Link', cssVar: '--ds-text-link', value: 'var(--ds-text-link)'},
        {
          name: 'Link Hovered',
          cssVar: '--ds-text-link-hovered',
          value: 'var(--ds-text-link-hovered)',
        },
      ],
    },
    {
      category: 'Money Text',
      description: 'Text colors for monetary values',
      colors: [
        {name: 'Money', cssVar: '--ds-text-money', value: 'var(--ds-text-money)'},
        {
          name: 'Money Pending',
          cssVar: '--ds-text-money-pending-or-null',
          value: 'var(--ds-text-money-pending-or-null)',
        },
        {
          name: 'Money Out',
          cssVar: '--ds-text-money-out',
          value: 'var(--ds-text-money-out)',
        },
        {
          name: 'Money In',
          cssVar: '--ds-text-money-in',
          value: 'var(--ds-text-money-in)',
        },
      ],
    },
    {
      category: 'Text on Surfaces',
      description: 'Text colors for use on colored backgrounds',
      colors: [
        {
          name: 'On Primary',
          cssVar: '--ds-text-on-primary',
          value: 'var(--ds-text-on-primary)',
        },
        {
          name: 'On Secondary',
          cssVar: '--ds-text-on-secondary',
          value: 'var(--ds-text-on-secondary)',
        },
        {
          name: 'On Secondary Hovered',
          cssVar: '--ds-text-on-secondary-hovered',
          value: 'var(--ds-text-on-secondary-hovered)',
        },
        {
          name: 'On Inverted',
          cssVar: '--ds-text-on-inverted',
          value: 'var(--ds-text-on-inverted)',
        },
        {
          name: 'On Inverted Secondary',
          cssVar: '--ds-text-on-inverted-secondary',
          value: 'var(--ds-text-on-inverted-secondary)',
        },
        {
          name: 'On Emphasized',
          cssVar: '--ds-text-on-emphasized',
          value: 'var(--ds-text-on-emphasized)',
        },
        {
          name: 'On Emphasized Hovered',
          cssVar: '--ds-text-on-emphasized-hovered',
          value: 'var(--ds-text-on-emphasized-hovered)',
        },
      ],
    },
    {
      category: 'Role Text',
      description: 'Text colors for user role badges',
      colors: [
        {
          name: 'Badge User Role',
          cssVar: '--ds-text-badge-user-role',
          value: 'var(--ds-text-badge-user-role)',
        },
        {
          name: 'Admin',
          cssVar: '--ds-text-role-admin',
          value: 'var(--ds-text-role-admin)',
        },
        {
          name: 'Bookkeeper',
          cssVar: '--ds-text-role-bookkeeper',
          value: 'var(--ds-text-role-bookkeeper)',
        },
        {
          name: 'Card Only',
          cssVar: '--ds-text-role-card-only',
          value: 'var(--ds-text-role-card-only)',
        },
        {
          name: 'Custom',
          cssVar: '--ds-text-role-custom',
          value: 'var(--ds-text-role-custom)',
        },
        {
          name: 'Employee',
          cssVar: '--ds-text-role-employee',
          value: 'var(--ds-text-role-employee)',
        },
      ],
    },

    // ---- Background tokens ----
    {
      category: 'General Backgrounds',
      description: 'Core background tokens for surfaces',
      colors: [
        {
          name: 'Default',
          cssVar: '--ds-background-default',
          value: 'var(--ds-background-default)',
        },
        {
          name: 'Default Hovered',
          cssVar: '--ds-background-default-hovered',
          value: 'var(--ds-background-default-hovered)',
        },
        {
          name: 'Sidebar',
          cssVar: '--ds-background-sidebar',
          value: 'var(--ds-background-sidebar)',
        },
        {
          name: 'Secondary',
          cssVar: '--ds-background-secondary',
          value: 'var(--ds-background-secondary)',
        },
        {
          name: 'Secondary Hovered',
          cssVar: '--ds-background-secondary-hovered',
          value: 'var(--ds-background-secondary-hovered)',
        },
        {
          name: 'Secondary High Contrast',
          cssVar: '--ds-background-secondary-high-contrast',
          value: 'var(--ds-background-secondary-high-contrast)',
        },
        {
          name: 'Emphasized',
          cssVar: '--ds-background-emphasized',
          value: 'var(--ds-background-emphasized)',
        },
        {
          name: 'Emphasized Hovered',
          cssVar: '--ds-background-emphasized-hovered',
          value: 'var(--ds-background-emphasized-hovered)',
        },
        {
          name: 'Inverted',
          cssVar: '--ds-background-inverted',
          value: 'var(--ds-background-inverted)',
        },
      ],
    },
    {
      category: 'Surface Backgrounds',
      description: 'Elevated surface, dialog, and layout region backgrounds',
      colors: [
        {
          name: 'Surface Floating',
          cssVar: '--ds-background-surface-floating',
          value: 'var(--ds-background-surface-floating)',
        },
        {
          name: 'Surface Raised',
          cssVar: '--ds-background-surface-raised',
          value: 'var(--ds-background-surface-raised)',
        },
        {
          name: 'Surface Dialog',
          cssVar: '--ds-background-surface-dialog',
          value: 'var(--ds-background-surface-dialog)',
        },
        {
          name: 'Surface Frosted',
          cssVar: '--ds-background-surface-frosted',
          value: 'var(--ds-background-surface-frosted)',
        },
        {
          name: 'Modal Scrim',
          cssVar: '--ds-background-modal-scrim',
          value: 'var(--ds-background-modal-scrim)',
        },
        {
          name: 'Canvas',
          cssVar: '--ds-background-canvas',
          value: 'var(--ds-background-canvas)',
        },
        {
          name: 'Foyer',
          cssVar: '--ds-background-foyer',
          value: 'var(--ds-background-foyer)',
        },
        {
          name: 'Guest Portal',
          cssVar: '--ds-background-guest-portal',
          value: 'var(--ds-background-guest-portal)',
        },
      ],
    },
    {
      category: 'Action Backgrounds',
      description: 'Button and interactive element backgrounds',
      colors: [
        {
          name: 'Primary',
          cssVar: '--ds-background-primary',
          value: 'var(--ds-background-primary)',
        },
        {
          name: 'Primary Hovered',
          cssVar: '--ds-background-primary-hovered',
          value: 'var(--ds-background-primary-hovered)',
        },
        {
          name: 'Destructive',
          cssVar: '--ds-background-destructive',
          value: 'var(--ds-background-destructive)',
        },
        {
          name: 'Destructive Hovered',
          cssVar: '--ds-background-destructive-hovered',
          value: 'var(--ds-background-destructive-hovered)',
        },
      ],
    },
    {
      category: 'Status Backgrounds',
      description: 'Status indicator background tints',
      colors: [
        {
          name: 'Highlight',
          cssVar: '--ds-background-highlight',
          value: 'var(--ds-background-highlight)',
        },
        {
          name: 'Success',
          cssVar: '--ds-background-success',
          value: 'var(--ds-background-success)',
        },
        {
          name: 'Error',
          cssVar: '--ds-background-error',
          value: 'var(--ds-background-error)',
        },
        {
          name: 'Warning',
          cssVar: '--ds-background-warning',
          value: 'var(--ds-background-warning)',
        },
        {
          name: 'Warning Hovered',
          cssVar: '--ds-background-warning-hovered',
          value: 'var(--ds-background-warning-hovered)',
        },
      ],
    },
    {
      category: 'Input Backgrounds',
      description: 'Form input state backgrounds',
      colors: [
        {
          name: 'Input Default',
          cssVar: '--ds-background-input',
          value: 'var(--ds-background-input)',
        },
        {
          name: 'Input Hovered',
          cssVar: '--ds-background-input-hovered',
          value: 'var(--ds-background-input-hovered)',
        },
        {
          name: 'Input Focused',
          cssVar: '--ds-background-input-focused',
          value: 'var(--ds-background-input-focused)',
        },
        {
          name: 'Input Disabled',
          cssVar: '--ds-background-input-disabled',
          value: 'var(--ds-background-input-disabled)',
        },
        {
          name: 'Input Checked',
          cssVar: '--ds-background-input-checked',
          value: 'var(--ds-background-input-checked)',
        },
        {
          name: 'Input Checked Hovered',
          cssVar: '--ds-background-input-checked-hovered',
          value: 'var(--ds-background-input-checked-hovered)',
        },
        {
          name: 'Input Checked Disabled',
          cssVar: '--ds-background-input-checked-disabled',
          value: 'var(--ds-background-input-checked-disabled)',
        },
      ],
    },
    {
      category: 'Role Backgrounds',
      description: 'User role badge backgrounds',
      colors: [
        {
          name: 'Badge User Role',
          cssVar: '--ds-background-badge-user-role',
          value: 'var(--ds-background-badge-user-role)',
        },
        {
          name: 'Admin',
          cssVar: '--ds-background-role-admin',
          value: 'var(--ds-background-role-admin)',
        },
        {
          name: 'Custom',
          cssVar: '--ds-background-role-custom',
          value: 'var(--ds-background-role-custom)',
        },
        {
          name: 'Bookkeeper',
          cssVar: '--ds-background-role-bookkeeper',
          value: 'var(--ds-background-role-bookkeeper)',
        },
        {
          name: 'Card Only',
          cssVar: '--ds-background-role-card-only',
          value: 'var(--ds-background-role-card-only)',
        },
        {
          name: 'Employee',
          cssVar: '--ds-background-role-employee',
          value: 'var(--ds-background-role-employee)',
        },
      ],
    },

    // ---- Icon tokens ----
    {
      category: 'Icon Colors',
      description: 'Semantic icon colors from Figma',
      colors: [
        {
          name: 'Default',
          cssVar: '--ds-icon-default',
          value: 'var(--ds-icon-default)',
        },
        {
          name: 'Primary',
          cssVar: '--ds-icon-primary',
          value: 'var(--ds-icon-primary)',
        },
        {
          name: 'Primary Hovered',
          cssVar: '--ds-icon-primary-hovered',
          value: 'var(--ds-icon-primary-hovered)',
        },
        {
          name: 'Secondary',
          cssVar: '--ds-icon-secondary',
          value: 'var(--ds-icon-secondary)',
        },
        {
          name: 'Tertiary',
          cssVar: '--ds-icon-tertiary',
          value: 'var(--ds-icon-tertiary)',
        },
        {
          name: 'Emphasized',
          cssVar: '--ds-icon-emphasized',
          value: 'var(--ds-icon-emphasized)',
        },
        {
          name: 'Success',
          cssVar: '--ds-icon-success',
          value: 'var(--ds-icon-success)',
        },
        {name: 'Error', cssVar: '--ds-icon-error', value: 'var(--ds-icon-error)'},
        {
          name: 'Destructive',
          cssVar: '--ds-icon-destructive',
          value: 'var(--ds-icon-destructive)',
        },
        {
          name: 'Warning',
          cssVar: '--ds-icon-warning',
          value: 'var(--ds-icon-warning)',
        },
        {
          name: 'Money In',
          cssVar: '--ds-icon-money-in',
          value: 'var(--ds-icon-money-in)',
        },
        {
          name: 'Money Out',
          cssVar: '--ds-icon-money-out',
          value: 'var(--ds-icon-money-out)',
        },
        {
          name: 'On Primary',
          cssVar: '--ds-icon-on-primary',
          value: 'var(--ds-icon-on-primary)',
        },
        {
          name: 'On Inverted',
          cssVar: '--ds-icon-on-inverted',
          value: 'var(--ds-icon-on-inverted)',
        },
        {
          name: 'On Inverted Success',
          cssVar: '--ds-icon-on-inverted-success',
          value: 'var(--ds-icon-on-inverted-success)',
        },
        {
          name: 'On Inverted Error',
          cssVar: '--ds-icon-on-inverted-error',
          value: 'var(--ds-icon-on-inverted-error)',
        },
      ],
    },

    // ---- Border tokens ----
    {
      category: 'Border Colors',
      description: 'Semantic border colors from Figma',
      colors: [
        {
          name: 'Default',
          cssVar: '--ds-border-default',
          value: 'var(--ds-border-default)',
        },
        {
          name: 'Emphasized',
          cssVar: '--ds-border-emphasized',
          value: 'var(--ds-border-emphasized)',
        },
        {
          name: 'Error',
          cssVar: '--ds-border-error',
          value: 'var(--ds-border-error)',
        },
        {
          name: 'On Inverted',
          cssVar: '--ds-border-on-inverted',
          value: 'var(--ds-border-on-inverted)',
        },
        {
          name: 'Avatar',
          cssVar: '--ds-border-avatar',
          value: 'var(--ds-border-avatar)',
        },
        {
          name: 'Input',
          cssVar: '--ds-border-input',
          value: 'var(--ds-border-input)',
        },
        {
          name: 'Input Emphasized',
          cssVar: '--ds-border-input-emphasized',
          value: 'var(--ds-border-input-emphasized)',
        },
        {
          name: 'Input Focused',
          cssVar: '--ds-border-input-focused',
          value: 'var(--ds-border-input-focused)',
        },
        {
          name: 'Input Focused Underline',
          cssVar: '--ds-border-input-focused-underline',
          value: 'var(--ds-border-input-focused-underline)',
        },
        {
          name: 'Input Error',
          cssVar: '--ds-border-input-error',
          value: 'var(--ds-border-input-error)',
        },
        {
          name: 'Input Error Underline',
          cssVar: '--ds-border-input-error-underline',
          value: 'var(--ds-border-input-error-underline)',
        },
        {
          name: 'Frosted',
          cssVar: '--ds-border-frosted',
          value: 'var(--ds-border-frosted)',
        },
        {
          name: 'Focus Ring',
          cssVar: '--ds-border-focus-ring',
          value: 'var(--ds-border-focus-ring)',
        },
        {
          name: 'Badge User Role',
          cssVar: '--ds-border-badge-user-role',
          value: 'var(--ds-border-badge-user-role)',
        },
      ],
    },

    // ---- Data visualization tokens ----
    {
      category: 'Data Visualization Colors',
      description: 'Colors for charts, graphs, and data visualization elements',
      colors: [
        {
          name: 'Line',
          cssVar: '--ds-data-visualization-line',
          value: 'var(--ds-data-visualization-line)',
        },
        {
          name: 'Line Primary',
          cssVar: '--ds-data-visualization-line-primary',
          value: 'var(--ds-data-visualization-line-primary)',
        },
        {
          name: 'Line Money In',
          cssVar: '--ds-data-visualization-line-money-in',
          value: 'var(--ds-data-visualization-line-money-in)',
        },
        {
          name: 'Line Money Out',
          cssVar: '--ds-data-visualization-line-money-out',
          value: 'var(--ds-data-visualization-line-money-out)',
        },
        {
          name: 'Line Marker',
          cssVar: '--ds-data-visualization-line-marker',
          value: 'var(--ds-data-visualization-line-marker)',
        },
        {
          name: 'Line Secondary',
          cssVar: '--ds-data-visualization-line-secondary',
          value: 'var(--ds-data-visualization-line-secondary)',
        },
        {
          name: 'Axis Line',
          cssVar: '--ds-data-visualization-axis-line',
          value: 'var(--ds-data-visualization-axis-line)',
        },
        {
          name: 'Tick Line',
          cssVar: '--ds-data-visualization-tick-line',
          value: 'var(--ds-data-visualization-tick-line)',
        },
        {
          name: 'Tick Line Minor',
          cssVar: '--ds-data-visualization-tick-line-minor',
          value: 'var(--ds-data-visualization-tick-line-minor)',
        },
        {
          name: 'Segment Primary',
          cssVar: '--ds-data-visualization-segment-primary',
          value: 'var(--ds-data-visualization-segment-primary)',
        },
        {
          name: 'Segment Secondary',
          cssVar: '--ds-data-visualization-segment-secondary',
          value: 'var(--ds-data-visualization-segment-secondary)',
        },
        {
          name: 'Segment Background',
          cssVar: '--ds-data-visualization-segment-background',
          value: 'var(--ds-data-visualization-segment-background)',
        },
        {
          name: 'Area Primary Start',
          cssVar: '--ds-data-visualization-area-primary-gradient-start',
          value: 'var(--ds-data-visualization-area-primary-gradient-start)',
        },
        {
          name: 'Area Primary Stop',
          cssVar: '--ds-data-visualization-area-primary-gradient-stop',
          value: 'var(--ds-data-visualization-area-primary-gradient-stop)',
        },
        {
          name: 'Area Money In Start',
          cssVar: '--ds-data-visualization-area-money-in-gradient-start',
          value: 'var(--ds-data-visualization-area-money-in-gradient-start)',
        },
        {
          name: 'Area Money In Stop',
          cssVar: '--ds-data-visualization-area-money-in-gradient-stop',
          value: 'var(--ds-data-visualization-area-money-in-gradient-stop)',
        },
        {
          name: 'Area Money Out Start',
          cssVar: '--ds-data-visualization-area-money-out-gradient-start',
          value: 'var(--ds-data-visualization-area-money-out-gradient-start)',
        },
        {
          name: 'Area Money Out Stop',
          cssVar: '--ds-data-visualization-area-money-out-gradient-stop',
          value: 'var(--ds-data-visualization-area-money-out-gradient-stop)',
        },
      ],
    },
  ]

  return (
    <div className="ds-page-stack-tight">
      {semanticColors.map(section => (
        <div
          key={section.category}
          id={section.category
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')}
        >
          <DSCard className="ds-card" noHover>
            <div data-slot="card-header" className="ds-card-header">
              <div
                data-slot="card-title"
                className="ds-card-title text-title-secondary"
              >
                {section.category}
              </div>
              <p
                className="text-body-sm mt-1"
                style={{color: 'var(--ds-neutral-base-600)'}}
              >
                {section.description}
              </p>
            </div>
            <div data-slot="card-content" className="ds-card-content">
              <div className="ds-color-grid-semantic">
                {section.colors.map(color => (
                  <SemanticColorSwatch
                    key={color.name}
                    name={color.name}
                    cssVar={color.cssVar}
                    value={color.value}
                  />
                ))}
              </div>
            </div>
          </DSCard>
        </div>
      ))}
    </div>
  )
}

export function ColorsGallery() {
  const {hash} = useLocation()

  useEffect(() => {
    if (!hash) {
      return
    }
    const id = hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'})
    }
  }, [hash])

  return (
    <div className="ds-page-stack-loose">
      <div>
        <h1 className="text-title-hero mb-2">Color System</h1>
        <p className="text-body-lg" style={{color: 'var(--ds-neutral-base-600)'}}>
          Complete color palette from the Figma Design System. Use foundational
          colors to create semantic colors for your application.
        </p>
      </div>

      {/* Semantic Colors */}
      <section id="semantic" className="ds-page-stack">
        <h2 className="text-title-secondary mb-2">Semantic Colors</h2>
        <SemanticColorsSection />
      </section>

      {/* Foundational Colors */}
      <section id="foundational" className="ds-page-stack">
        <h2 className="text-title-secondary mb-2">Foundational Colors</h2>
        <div className="ds-page-stack">
          {COLOR_FAMILIES.map(family => (
            <div key={family} className="ds-page-stack-tight">
              <ColorFamilySection family={family} series="base" />
              <ColorFamilySection family={family} series="magic" />
            </div>
          ))}
        </div>
      </section>

      {/* Usage Guidelines */}
      <div id="usage-guidelines">
        <DSCard className="ds-card ds-gallery-highlight-card" noHover>
          <div data-slot="card-header" className="ds-card-header">
            <div
              data-slot="card-title"
              className="ds-card-title text-title-secondary"
            >
              Usage Guidelines
            </div>
          </div>
          <div
            data-slot="card-content"
            className="ds-card-content space-y-4 text-body"
          >
            <div>
              <h3 className="text-label-demi mb-2">Base Series</h3>
              <p style={{color: 'var(--ds-neutral-base-600)'}}>
                Use for backgrounds, surfaces, and neutral elements. Provides a
                comprehensive gradient from light to dark shades.
              </p>
            </div>
            <div>
              <h3 className="text-label-demi mb-2">Magic Series</h3>
              <p style={{color: 'var(--ds-neutral-base-600)'}}>
                Use for interactive elements, accents, and brand colors. Curated
                variations optimized for UI components.
              </p>
            </div>
            <div>
              <h3 className="text-label-demi mb-2">CSS Variables</h3>
              <p style={{color: 'var(--ds-neutral-base-600)'}}>
                All colors are available as CSS variables. Use semantic color
                variables (e.g.,{' '}
                <code className="ds-gallery-code-inline">--ds-purple-magic-600</code>
                ) for consistent theming.
              </p>
            </div>
          </div>
        </DSCard>
      </div>
    </div>
  )
}
