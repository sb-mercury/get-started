import classnames from 'classnames'

/**
 * Utility function for conditionally constructing className strings.
 * Matches mercury-web's classnames usage.
 *
 * @example
 * cn("base-class", isActive && "active", disabled && "disabled")
 * cn("flex items-center", className)
 */
export function cn(...inputs: classnames.ArgumentArray) {
  return classnames(...inputs)
}
