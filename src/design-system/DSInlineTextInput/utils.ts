/**
 * Handles special-case logic for `Enter` behaviour.
 *
 *  - If a `focusOnEnter` element is provided, it will be focused when
 *    `Enter` is pressed.
 *  - If `blurOnEnter` is true, and a `focusOnEnter` element was _not_
 *    provided, the current element will be blurred when `Enter` is
 *    pressed.
 *  - If the input is a `textarea` and `Shift` is held down, the input
 *    will not submit.
 */
export const handleFocusAndBlurOnEnter = (
  event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
  focusOnEnter?: HTMLElement | null,
  blurOnEnter?: boolean,
) => {
  // Avoid triggering focusOnEnter if the Shift key is held down
  // to allow adding new lines in a text area.
  const isShiftInTextArea =
    event.shiftKey && (event.target as HTMLTextAreaElement).type === 'textarea'

  if (event.key === 'Enter' && !isShiftInTextArea) {
    let wasHandled = false

    if (focusOnEnter) {
      focusOnEnter.focus()
      wasHandled = true
    } else if (blurOnEnter) {
      event.currentTarget.blur()
    }

    if (wasHandled) {
      // Prevent the onKeyPress event from being called for
      // this onKeyDown event.
      event.preventDefault()
    }
  }
}
