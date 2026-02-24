/**
 * Design System — DSPhoneInput hooks
 * Migrated from mercury-web/src/design-system/DSPhoneInput/hooks.ts
 */
import {useCallback, useRef, useState} from 'react'

/**
 * Hook to force a rerender on command.
 */
const useRerender = () => {
  const [, rerender] = useState({})
  return useCallback(() => rerender({}), [])
}

/**
 * Custom hook that merges external state (from props) and internal
 * state. Needed because the phone input value must update both when
 * new props arrive (controlled input) and when the user types
 * (as-you-type formatting).
 *
 * Returns a [state, setState] tuple just like useState.
 */
export const useMergedState = <S>(externalState: S): [S, (newState: S) => void] => {
  const rerender = useRerender()

  const stateRef = useRef<S>(externalState)
  const externalStateRef = useRef<S>(externalState)

  if (externalStateRef.current !== externalState) {
    stateRef.current = externalState
    externalStateRef.current = externalState
  }

  const setState = useCallback(
    (newState: S) => {
      stateRef.current = newState
      rerender()
    },
    [rerender],
  )

  return [stateRef.current, setState]
}
