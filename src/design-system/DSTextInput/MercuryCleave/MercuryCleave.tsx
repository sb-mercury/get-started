import Cleave from 'cleave.js/react'
import type {Props} from 'cleave.js/react/props'
import React, {useRef} from 'react'

type MercuryCleaveProps = Props

// Direct copy of how Cleave checks for android devices
// https://github.com/nosir/cleave.js/blob/v1.4.10/src/utils/Util.js#L222-L224
const isAndroid = () => navigator && /android/i.test(navigator.userAgent)

// Wrapper component around the Cleave input masker plugin
const MercuryCleave = React.forwardRef<HTMLInputElement, MercuryCleaveProps>(
  ({onChange, options, htmlRef, ...props}, ref) => {
    const onChangeTimerId = useRef<ReturnType<typeof setTimeout> | null>(null)

    return (
      <Cleave
        // Force Cleave to re-render when options change
        // (Cleave does not automatically do this)
        key={JSON.stringify(options)}
        {...props}
        // NB: these are two different dashes. The replacement value
        // is the one that Cleave understands as a minus sign. The
        // Cleave library has issues with the longer dash that our
        // own `decimalPrettifier` intentionally produces, and since
        // users could paste that in from anywhere else too, we fix
        // it here.
        value={
          typeof props.value === 'string'
            ? props.value.replace('\u2212', '-')
            : props.value
        }
        options={options}
        onChange={event => {
          // Reference:
          // https://github.com/nosir/cleave.js/blob/v1.4.10/src/Cleave.react.js#L414-L420
          //
          // When viewed on an Android device, Cleave internally
          // has a delay before setting its internal value for the
          // input. If the onChange handler triggers any synchronous
          // rendering, then value of the target input will get out
          // of sync, causing it to fallback to the previous value
          // (before the change).
          //
          // The delay below waits for Cleave's internal state to
          // settle before allowing any renders to occur in the
          // change event handler.
          if (onChange && isAndroid()) {
            // Debounce onChange event if multiple inputs are
            // triggered before the timeout threshold is reached
            if (onChangeTimerId.current) {
              clearTimeout(onChangeTimerId.current)
            }
            onChangeTimerId.current = setTimeout(() => {
              onChangeTimerId.current = null
              onChange(event)
            }, 5)
          } else if (onChange) {
            onChange(event)
          }
        }}
        htmlRef={
          htmlRef ||
          (callbackRef => {
            // Cleave only supports the callback version of react
            // ref assigning so we have to figure out what type was
            // provided to us and handle it appropriately.
            if (!ref) {
              return
            }

            if (typeof ref === 'function') {
              ref(callbackRef)
            } else {
              // https://github.com/facebook/react/issues/13029
              ref.current = callbackRef
            }
          })
        }
      />
    )
  },
)

MercuryCleave.displayName = 'MercuryCleave'

export default MercuryCleave
