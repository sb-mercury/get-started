import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

type TColorMode = 'light' | 'dark'
type TColorTheme = TColorMode | 'system'

interface ThemeContextValue {
  theme: TColorTheme
  colorMode: TColorMode
  setTheme: (theme: TColorTheme) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'system',
  colorMode: 'light',
  setTheme: () => {},
})

const STORAGE_KEY = 'mercury-color-theme'

function resolveColorMode(theme: TColorTheme): TColorMode {
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }
  return theme
}

function applyThemeToDOM(colorMode: TColorMode) {
  document.documentElement.setAttribute('data-theme', colorMode)
}

export function ThemeProvider({children}: {children: React.ReactNode}) {
  const [theme, setThemeState] = useState<TColorTheme>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored
    }
    return 'system'
  })

  const colorMode = resolveColorMode(theme)

  const setTheme = useCallback((newTheme: TColorTheme) => {
    setThemeState(newTheme)
    localStorage.setItem(STORAGE_KEY, newTheme)
  }, [])

  // Apply theme to DOM
  useEffect(() => {
    applyThemeToDOM(colorMode)
  }, [colorMode])

  // Listen for system preference changes when in "system" mode
  useEffect(() => {
    if (theme !== 'system') {
      return
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => {
      applyThemeToDOM(resolveColorMode('system'))
    }

    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [theme])

  const value = useMemo(
    () => ({theme, colorMode, setTheme}),
    [theme, colorMode, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useColorTheme() {
  return useContext(ThemeContext)
}

export type {TColorMode, TColorTheme}
