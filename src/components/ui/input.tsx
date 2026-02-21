import classnames from 'classnames'
import React from 'react'

function Input({className, type, ...props}: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={classnames('ds-input', className)}
      {...props}
    />
  )
}

export {Input}
