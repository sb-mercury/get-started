import React from 'react'

/**
 * Wraps `forwardRef` to work with generic components.
 *
 * @see https://fettblog.eu/typescript-react-generic-forward-refs/
 * @see https://www.totaltypescript.com/forwardref-with-generic-components
 */
export function forwardRefForGenericComponent<T, P>(
  render: (
    props: React.PropsWithoutRef<P>,
    ref: React.ForwardedRef<T>,
  ) => React.ReactNode | null,
): (
  props: React.PropsWithoutRef<P> & React.RefAttributes<T>,
) => React.ReactNode | null {
  return React.forwardRef(render)
}
