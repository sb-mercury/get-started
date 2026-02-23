import type {CopyStatus} from './types'

export const tooltipStatusMessages: Record<CopyStatus, string> = {
  idle: 'Click to copy',
  success: 'Copied',
  error: 'Failed to copy to clipboard',
}
