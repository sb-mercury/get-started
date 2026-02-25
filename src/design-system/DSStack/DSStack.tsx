import DSFlex from '@/design-system/DSFlex/DSFlex'
import type {DSFlexProps} from '@/design-system/DSFlex/DSFlex'
import React from 'react'

export type DSStackProps = DSFlexProps

const DSStack = React.forwardRef<HTMLElement, DSStackProps>((props, ref) => {
  return <DSFlex ref={ref} flexDirection="column" {...props} />
})

DSStack.displayName = 'DSStack'

export default DSStack
