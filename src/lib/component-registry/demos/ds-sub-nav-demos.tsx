import DSSubNav from '@/design-system/DSSubNav/DSSubNav'
import DSText from '@/design-system/DSText/DSText'
import React from 'react'

type SettingsTab = 'general' | 'security' | 'notifications' | 'billing' | 'team'

export function DSSubNavDefaultDemo() {
  const [selected, setSelected] = React.useState<SettingsTab>('general')

  const navItems = [
    {id: 'general' as const, url: '#general', label: 'General'},
    {id: 'security' as const, url: '#security', label: 'Security'},
    {
      id: 'notifications' as const,
      url: '#notifications',
      label: 'Notifications',
    },
    {id: 'billing' as const, url: '#billing', label: 'Billing'},
    {id: 'team' as const, url: '#team', label: 'Team'},
  ]

  return (
    <div className="flex gap-8 p-4">
      <DSSubNav
        navItems={navItems.map(item => ({
          ...item,
          url: '#',
        }))}
        navLabel="Settings"
        selectedNavItem={selected}
      />
      <div className="flex flex-col gap-2">
        <DSText size="title-minor">Selected: {selected}</DSText>
        <div className="flex gap-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              style={{
                padding: '4px 8px',
                borderRadius: 'var(--ds-border-radius-medium)',
                border: '1px solid var(--ds-border-default)',
                background:
                  selected === item.id
                    ? 'var(--ds-background-default-hovered)'
                    : 'transparent',
                cursor: 'pointer',
                fontFamily: 'var(--ds-font-family-text)',
                fontSize: 13,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DSSubNavWithCountsDemo() {
  const [selected, setSelected] = React.useState<string>('inbox')

  const navItems = [
    {id: 'inbox', url: '#', label: 'Inbox', count: 12},
    {id: 'sent', url: '#', label: 'Sent', count: 45},
    {id: 'drafts', url: '#', label: 'Drafts', count: 3},
    {id: 'archived', url: '#', label: 'Archived', count: 128},
    {id: 'spam', url: '#', label: 'Spam', count: 0},
  ]

  return (
    <div className="flex gap-8 p-4">
      <DSSubNav navItems={navItems} navLabel="Messages" selectedNavItem={selected} />
      <div className="flex flex-col gap-2">
        <DSText size="title-minor">Selected: {selected}</DSText>
        <div className="flex gap-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              style={{
                padding: '4px 8px',
                borderRadius: 'var(--ds-border-radius-medium)',
                border: '1px solid var(--ds-border-default)',
                background:
                  selected === item.id
                    ? 'var(--ds-background-default-hovered)'
                    : 'transparent',
                cursor: 'pointer',
                fontFamily: 'var(--ds-font-family-text)',
                fontSize: 13,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DSSubNavWithDisabledDemo() {
  const [selected, setSelected] = React.useState<string>('overview')

  const navItems = [
    {id: 'overview', url: '#', label: 'Overview'},
    {id: 'analytics', url: '#', label: 'Analytics'},
    {
      id: 'reports',
      url: '#',
      label: 'Reports',
      disabled: true,
    },
    {
      id: 'exports',
      url: '#',
      label: 'Exports',
      disabled: true,
      count: 5,
    },
  ]

  return (
    <div className="flex gap-8 p-4">
      <DSSubNav
        navItems={navItems}
        navLabel="Dashboard"
        selectedNavItem={selected}
      />
      <div className="flex flex-col gap-2">
        <DSText size="title-minor">Selected: {selected}</DSText>
        <DSText size="body-secondary" color="text-secondary">
          "Reports" and "Exports" are disabled
        </DSText>
        <div className="flex gap-2">
          {navItems
            .filter(item => !item.disabled)
            .map(item => (
              <button
                key={item.id}
                onClick={() => setSelected(item.id)}
                style={{
                  padding: '4px 8px',
                  borderRadius: 'var(--ds-border-radius-medium)',
                  border: '1px solid var(--ds-border-default)',
                  background:
                    selected === item.id
                      ? 'var(--ds-background-default-hovered)'
                      : 'transparent',
                  cursor: 'pointer',
                  fontFamily: 'var(--ds-font-family-text)',
                  fontSize: 13,
                }}
              >
                {item.label}
              </button>
            ))}
        </div>
      </div>
    </div>
  )
}

export const dsSubNavVariantComponents: Record<string, React.ComponentType> = {
  Default: DSSubNavDefaultDemo,
  'With Counts': DSSubNavWithCountsDemo,
  'With Disabled Items': DSSubNavWithDisabledDemo,
}
