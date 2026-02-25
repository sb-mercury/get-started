import type {TColorTheme} from '@/context/ThemeContext'
import {useColorTheme} from '@/context/ThemeContext'
import DSText from '@/design-system/DSText/DSText'
import {Menu, MenuButton, MenuItem, useMenuStore} from '@ariakit/react'
import {faCheck, faChevronRight} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {useCallback} from 'react'

const themeMenuItems: Record<
  TColorTheme,
  {text: string; subtext: string | undefined}
> = {
  system: {
    text: 'System default',
    subtext: undefined,
  },
  dark: {
    text: 'Dark mode',
    subtext: undefined,
  },
  light: {
    text: 'Light mode',
    subtext: undefined,
  },
}

const themeKeys: TColorTheme[] = ['system', 'dark', 'light']

interface ThemeMenuItemProps {
  onSelect: () => void
}

export default function ThemeMenuItem({onSelect}: ThemeMenuItemProps) {
  const submenuStore = useMenuStore()
  const {theme: currentTheme, setTheme} = useColorTheme()

  const applyTheme = useCallback(
    (newTheme: TColorTheme) => {
      setTheme(newTheme)
      onSelect()
    },
    [onSelect, setTheme],
  )

  return (
    <>
      <MenuButton
        store={submenuStore}
        showOnHover
        render={
          <MenuItem className="ds-dropdown-item theme-submenu-button">
            <DSText size="body-secondary">Appearance</DSText>
            <FontAwesomeIcon
              icon={faChevronRight}
              style={{
                fontSize: 10,
                color: 'var(--ds-icon-tertiary)',
              }}
            />
          </MenuItem>
        }
      />

      <Menu
        store={submenuStore}
        className="ds-dropdown-content"
        shift={-10}
        gutter={8}
        portal
        style={{minWidth: 176}}
      >
        {themeKeys.map(theme => {
          const isSelected = theme === currentTheme
          return (
            <MenuItem
              key={theme}
              className="ds-dropdown-item"
              style={isSelected ? undefined : {paddingLeft: 30}}
              onClick={() => applyTheme(theme)}
            >
              {isSelected && (
                <FontAwesomeIcon
                  icon={faCheck}
                  style={{
                    width: 11,
                    height: 11,
                    color: 'var(--ds-icon-primary)',
                  }}
                />
              )}
              <DSText size="body-secondary">{themeMenuItems[theme].text}</DSText>
            </MenuItem>
          )
        })}
      </Menu>
    </>
  )
}
