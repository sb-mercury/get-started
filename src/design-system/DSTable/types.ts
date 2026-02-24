import type React from 'react'

export type TDSTableStatus = 'pending' | 'error' | 'success' | 'noData'

export type TDSTableStatusAndMessage = {
  status: TDSTableStatus
  statusMessage?: React.ReactNode
}

export type TDSTableCellWidthProp = number | string
