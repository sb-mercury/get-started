/**
 * Design System — Avatar Component
 * Migrated from mercury-web/src/design-system/DSAvatar/
 *
 * Flattened: BaseAvatar + TextAvatar + ImageAvatar merged into
 * a single file. Removed ramda dependency, session replay masks,
 * and DSImageWithFallback.
 */
import classnames from 'classnames'
import React from 'react'
import styles from './DSAvatar.module.css'

export type AvatarSize = 'small' | 'large' | 'custom'

export interface DSAvatarProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'children' | 'className'
> {
  classNames?: {
    wrapper?: string
    hoveredWrapper?: string
  }

  size?: AvatarSize

  /** Forces hover state visually. */
  forceHover?: boolean

  /** Disables hover effect. */
  noHover?: boolean

  /**
   * When true, renders as a square with rounded corners
   * instead of a circle.
   */
  orgStyle?: boolean

  divRef?: React.Ref<HTMLDivElement>

  /**
   * Image URL. When provided, renders an image avatar.
   * Takes precedence over `name`.
   */
  avatarSrc?: string

  /**
   * Name for initials avatar. Accepts a string or
   * {firstName, lastName} object.
   */
  name?: string | {firstName: string; lastName: string}

  /** Fallback content when image fails to load. */
  fallback?: React.ReactNode
}

const VALID_CHARS = new Set('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split(''))

function removeDiacritics(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0) {
    return ''
  }
  const first = parts[0]?.charAt(0)?.toUpperCase() ?? ''
  const last =
    parts.length > 1 ? (parts[parts.length - 1]?.charAt(0)?.toUpperCase() ?? '') : ''
  return first + last
}

function stringToClassName(str: string): string {
  if (str === '') {
    return 'backup-color'
  }
  const firstLetter = removeDiacritics(str.charAt(0)).toUpperCase()
  if (VALID_CHARS.has(firstLetter)) {
    return `starts-with-${firstLetter}`
  }
  return 'backup-color'
}

const DSAvatar = ({
  avatarSrc,
  name,
  classNames,
  forceHover,
  noHover,
  size = 'small',
  orgStyle,
  divRef,
  fallback,
  onMouseEnter: externalOnMouseEnter,
  onMouseLeave: externalOnMouseLeave,
  ...divProps
}: DSAvatarProps) => {
  const [hovered, setHovered] = React.useState(false)
  const [imgError, setImgError] = React.useState(false)

  if (!avatarSrc && !name) {
    return null
  }

  const isImage = !!avatarSrc && !imgError

  const stringName =
    typeof name === 'string'
      ? name
      : name
        ? `${name.firstName} ${name.lastName}`
        : ''

  const initials = orgStyle
    ? (getInitials(stringName).at(0) ?? '')
    : getInitials(stringName)
  const firstLetter = initials.at(0) || '?'
  const secondLetter = initials.at(1)

  const colorClass = stringToClassName(stringName)

  return (
    <div
      {...divProps}
      ref={divRef}
      className={classnames(
        size !== 'custom' && styles[size],
        !orgStyle ? styles.circle : styles.square,
        noHover && styles.noHover,
        forceHover && styles.forceHover,
        (forceHover || hovered) && !noHover && classNames?.hoveredWrapper,
        isImage ? styles.iconAvatar : styles.textAvatar,
        !isImage && styles[colorClass],
        classNames?.wrapper,
      )}
      onMouseEnter={event => {
        setHovered(true)
        externalOnMouseEnter?.(event)
      }}
      onMouseLeave={event => {
        setHovered(false)
        externalOnMouseLeave?.(event)
      }}
    >
      {isImage ? (
        <img
          src={avatarSrc}
          alt=""
          className={classnames(
            styles.avatarImg,
            !orgStyle ? styles.circle : styles.square,
          )}
          onError={() => setImgError(true)}
        />
      ) : imgError && fallback ? (
        fallback
      ) : (
        <>
          <span
            className={classnames(
              secondLetter ? '' : styles['last-letter'],
              styles.offsetUpwards,
            )}
          >
            {firstLetter}
          </span>
          {secondLetter && (
            <span
              className={classnames(styles['last-letter'], styles.offsetUpwards)}
            >
              {secondLetter}
            </span>
          )}
        </>
      )}
    </div>
  )
}

export default DSAvatar
