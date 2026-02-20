import type React from 'react'

export const scrollIntoView = (
  targetElementRef: React.RefObject<HTMLElement | null>,
  scrollContainerRef: React.RefObject<HTMLElement | null>,
  scrollIntoViewOptions?: ScrollIntoViewOptions,
  alwaysScroll?: boolean,
) => {
  const scrollContainer = scrollContainerRef.current
  const targetElement = targetElementRef.current

  if (!scrollContainer || !targetElement) {
    return
  }

  const scrollContainerRect = scrollContainer.getBoundingClientRect()
  const targetRect = targetElement.getBoundingClientRect()

  const targetElementIsVisible =
    targetRect.top >= scrollContainerRect.top &&
    targetRect.bottom <= scrollContainerRect.bottom

  if (!targetElementIsVisible || alwaysScroll) {
    const defaultScrollOptions: ScrollIntoViewOptions = {
      behavior: 'auto',
      block: 'nearest',
    }

    const componentScrollOptions = scrollIntoViewOptions ?? defaultScrollOptions

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const preferredScrollOptions: ScrollIntoViewOptions = prefersReducedMotion
      ? {...componentScrollOptions, behavior: 'auto'}
      : componentScrollOptions

    targetElement.scrollIntoView(preferredScrollOptions)
  }
}
