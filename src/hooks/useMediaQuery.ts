import mediaQueries from '@/design-system/tokens/mediaQueries'
import {useSyncExternalStore} from 'react'

export function useMediaQuery(query: string) {
  const subscribe = (callback: () => void) => {
    const media = window.matchMedia(query)
    media.addEventListener('change', callback)
    return () => {
      media.removeEventListener('change', callback)
    }
  }
  const getSnapshot = () => window.matchMedia(query).matches

  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

export function useIsPortraitPhoneOrThinner() {
  return useMediaQuery(mediaQueries['mobile-only'])
}

export function useIsLandscapePhoneOrThinner() {
  return useMediaQuery(mediaQueries['mobile-landscape-and-thinner'])
}

export function useIsTabletOrWider() {
  return useMediaQuery(mediaQueries['tablet-and-wider'])
}

export function useIsTabletOrThinner() {
  return useMediaQuery(mediaQueries['tablet-and-thinner'])
}

export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

export function useIsPortraitOrientation() {
  return useMediaQuery('(orientation: portrait)')
}
