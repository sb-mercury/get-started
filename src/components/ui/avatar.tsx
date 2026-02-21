import classnames from 'classnames'
import * as AvatarPrimitive from '@radix-ui/react-avatar'
import React from 'react'

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={classnames('ds-avatar', className)}
      style={{width: 32, height: 32}}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={classnames('ds-avatar-image', className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={classnames('ds-avatar-fallback', className)}
      {...props}
    />
  )
}

export {Avatar, AvatarImage, AvatarFallback}
