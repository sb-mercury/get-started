import {colorNameToVar} from '@/design-system/tokens/colors/utils'
import React from 'react'

type IDSVisualCheckboxProps = Pick<
  React.SVGProps<SVGSVGElement>,
  'className' | 'aria-hidden' | 'aria-label' | 'aria-labelledby'
>

/** @deprecated — Legacy SVG hack for non-interactive checkbox visuals in DSCombobox/DSTagInput. */
export const Unchecked = (props: IDSVisualCheckboxProps) => (
  <svg
    width="20"
    height="20"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <rect
      x="2"
      y="2"
      rx="4"
      ry="4"
      width="16"
      height="16"
      fill={colorNameToVar('background-input')}
      stroke={colorNameToVar('border-input-emphasized')}
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
)

/** @deprecated — Legacy SVG hack for non-interactive checkbox visuals in DSCombobox/DSTagInput. */
export const Checked = (props: IDSVisualCheckboxProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0"
    y="0"
    viewBox="0 0 20 20"
    width="20"
    height="20"
    aria-hidden="true"
    {...props}
  >
    <path
      fill={colorNameToVar('background-input-checked')}
      d="M6,2h8c2.2,0,4,1.8,4,4v8c0,2.2-1.8,4-4,4H6c-2.2,0-4-1.8-4-4V6C2,3.8,3.8,2,6,2z"
    />
    <path
      fill={colorNameToVar('icon-on-inverted')}
      d="M13.9,6.3l-5.7,5.7L6.1,9.9C6,9.8,5.9,9.8,5.8,9.9l-0.6,0.6c-0.1,0.1-0.1,0.3,0,0.4L8,13.7
      c0.1,0.1,0.3,0.1,0.4,0l6.4-6.4c0.1-0.1,0.1-0.3,0-0.4l-0.6-0.6C14.1,6.2,14,6.2,13.9,6.3z"
    />
  </svg>
)

/** @deprecated — Legacy SVG hack for non-interactive checkbox visuals in DSCombobox/DSTagInput. */
export const Indeterminate = (props: IDSVisualCheckboxProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    x="0"
    y="0"
    viewBox="0 0 20 20"
    width="20"
    height="20"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <rect
      x="2"
      y="2"
      rx="4"
      ry="4"
      width="16"
      height="16"
      fill={colorNameToVar('background-input-checked')}
    />
    <rect
      x="6"
      y="9"
      rx="6"
      ry="9"
      width="8"
      height="1"
      fill={colorNameToVar('icon-on-inverted')}
    />
  </svg>
)
