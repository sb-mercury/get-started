import React from 'react'

export interface IDSUnstyledButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  preventDefault?: boolean
}

export const DSUnstyledButton = React.forwardRef<
  HTMLButtonElement,
  IDSUnstyledButtonProps
>((props, ref) => {
  const {
    onClick,
    type,
    preventDefault = type !== 'submit',
    ...htmlButtonProps
  } = props

  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      {...htmlButtonProps}
      onClick={e => {
        if (preventDefault) {
          e.preventDefault()
        }
        onClick?.(e)
      }}
    >
      {htmlButtonProps.children}
    </button>
  )
})

DSUnstyledButton.displayName = 'DSUnstyledButton'

export default DSUnstyledButton
