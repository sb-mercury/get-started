import type {DSFlexProps} from '@/design-system/DSFlex/DSFlex'
import DSStack from '@/design-system/DSStack/DSStack'
import React from 'react'

type DSHStackProps = Omit<DSFlexProps, 'alignItems' | 'flexDirection'>

const DSHStack = React.forwardRef<HTMLElement, DSHStackProps>((props, ref) => {
  return <DSStack ref={ref} alignItems="center" flexDirection="row" {...props} />
})

DSHStack.displayName = 'DSHStack'

export default DSHStack
