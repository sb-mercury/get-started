import type {DSFlexProps} from '@/design-system/DSFlex/DSFlex'
import DSStack from '@/design-system/DSStack/DSStack'
import React from 'react'

type DSVStackProps = Omit<DSFlexProps, 'alignItems' | 'flexDirection'>

const DSVStack = React.forwardRef<HTMLElement, DSVStackProps>((props, ref) => {
  return <DSStack ref={ref} alignItems="center" flexDirection="column" {...props} />
})

DSVStack.displayName = 'DSVStack'

export default DSVStack
