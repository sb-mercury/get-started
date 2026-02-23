declare module 'react-text-mask-hoc' {
  export interface TextMaskNextState {
    value: string
    caretPosition: number
  }

  export interface TextMaskConfig {
    currentCaretPosition: number
    guide: boolean
    keepCharPositions: boolean
    placeholder: string
    placeholderChar: string
    previousConformedValue: string
    rawValue: string
  }

  export interface TextMaskProps extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'onChange'
  > {
    value?: string | number
    isControlled?: boolean
    onChange?: (
      event: React.ChangeEvent<HTMLInputElement>,
      nextState: TextMaskNextState,
    ) => void
    placeholderChar?: string
    mask?: (string | RegExp)[] | ((rawValue: string) => (string | RegExp)[])
    guide?: boolean
    keepCharPositions?: boolean
    pipe?: (
      conformedValue: string,
      config: TextMaskConfig,
    ) => false | string | {value: string; indexesOfPipedChars: number[]}
    onReject?: (infos: {
      conformedValue: string
      maskRejection: boolean
      pipeRejection: boolean
    }) => void
    Component: unknown
    componentRef?: (ref: {input: HTMLInputElement | null} | null) => void
    inputMode?:
      | 'none'
      | 'text'
      | 'tel'
      | 'url'
      | 'email'
      | 'numeric'
      | 'decimal'
      | 'search'
  }

  export class TextMask extends React.Component<TextMaskProps> {
    blur: () => void
    focus: () => void
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const InputAdapter: React.ComponentType<any>
}
