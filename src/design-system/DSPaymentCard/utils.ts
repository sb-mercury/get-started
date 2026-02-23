import type {TCardStatus, TTooltipState} from './types'

/** Format card number with spaces every 4 digits */
export const formatCardNumber = (num: string): string =>
  num
    .replace(/\D/g, '')
    .replace(/(.{4})/g, '$1 ')
    .trim()

/** Mask a card number showing only last N digits */
export const maskCardNumber = (lastFour: string): string =>
  `•••• •••• •••• ${lastFour}`

export const tooltipText = (state: TTooltipState): string => {
  switch (state.state) {
    case 'idle':
      return 'Click to reveal'
    case 'revealed':
      return 'Click to copy'
    case 'copied':
      return 'Copied'
    case 'error':
      return state.message ?? 'Something went wrong'
  }
}

export const statusLabel = (status: TCardStatus): string => {
  const map: Record<TCardStatus, string> = {
    active: 'Active',
    frozen: 'Frozen',
    cancelled: 'Cancelled',
    locked: 'Locked',
    expired: 'Expired',
  }
  return map[status]
}
