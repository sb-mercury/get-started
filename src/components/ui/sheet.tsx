'use client'

import {Icon} from '@/components/ui/icon'
import {faXmark} from '@/icons'
import * as SheetPrimitive from '@radix-ui/react-dialog'
import classnames from 'classnames'
import React from 'react'

function Sheet({...props}: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({...props}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={classnames('ds-sheet-overlay', className)}
      {...props}
    />
  )
}

interface SheetContentProps extends React.ComponentProps<
  typeof SheetPrimitive.Content
> {
  side?: 'top' | 'bottom' | 'left' | 'right'
  showCloseButton?: boolean
}

function SheetContent({
  side = 'right',
  className,
  children,
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={classnames('ds-sheet-content', className)}
        {...props}
      >
        {showCloseButton && (
          <SheetPrimitive.Close data-slot="sheet-close" className="ds-sheet-close">
            <Icon icon={faXmark} size="small" />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
        {children}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-header"
      className={classnames('ds-sheet-header', className)}
      {...props}
    />
  )
}

function SheetFooter({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-footer"
      className={classnames('ds-sheet-footer', className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={classnames('ds-sheet-title text-title-secondary', className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={classnames('ds-sheet-description text-body-sm', className)}
      {...props}
    />
  )
}

function SheetBody({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-body"
      className={classnames('flex-1 overflow-y-auto px-6', className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
