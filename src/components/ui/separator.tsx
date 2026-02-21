import classnames from 'classnames'
import * as SeparatorPrimitive from '@radix-ui/react-separator'
import React from 'react'

function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={classnames('ds-separator', className)}
      {...props}
    />
  )
}

export {Separator}
