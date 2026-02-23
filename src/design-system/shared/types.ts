import type React from 'react'

export type TDSPlacement = 'top' | 'bottom' | 'right' | 'left'

export type TDSContentWithPlacement<
  Placement extends TDSPlacement,
  Content extends React.ReactNode = React.ReactNode,
> = {
  content: Content
  placement: Placement
}

export type TDSContentWithPlacementSlot<
  Placement extends TDSPlacement,
  Content extends React.ReactNode = React.ReactNode,
> = Content | TDSContentWithPlacement<Placement, Content>

export const isContentWithPlacement = <
  Placement extends TDSPlacement,
  Content extends React.ReactNode = React.ReactNode,
>(
  prop: TDSContentWithPlacementSlot<Placement, Content>,
): prop is TDSContentWithPlacement<Placement, Content> => {
  return (
    typeof prop === 'object' &&
    prop !== null &&
    'content' in prop &&
    'placement' in prop
  )
}

export type TDSTextInputType =
  | 'date'
  | 'datetime-local'
  | 'email'
  | 'hidden'
  | 'month'
  | 'number'
  | 'password'
  | 'search'
  | 'tel'
  | 'text'
  | 'time'
  | 'url'
  | 'week'
