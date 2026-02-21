import classnames from 'classnames'
import React from 'react'

function Card({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="card" className={classnames('ds-card', className)} {...props} />
}

function CardHeader({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={classnames('ds-card-header', className)}
      {...props}
    />
  )
}

function CardTitle({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      className={classnames('ds-card-title text-title-secondary', className)}
      {...props}
    />
  )
}

function CardDescription({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={classnames('ds-card-description text-body-sm', className)}
      {...props}
    />
  )
}

function CardAction({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={classnames('ds-card-action', className)}
      {...props}
    />
  )
}

function CardContent({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={classnames('ds-card-content', className)}
      {...props}
    />
  )
}

function CardFooter({className, ...props}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={classnames('ds-card-footer', className)}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
