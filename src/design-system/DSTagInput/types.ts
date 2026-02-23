import type React from 'react'

export type TDSTagInputProps = {
  classNames?: {
    /** Classname to be set on the parent `div` element. */
    wrapper?: string
  }

  /**
   * When `true`, the focus method is called on the input.
   * @default false
   */
  autoFocus?: boolean

  /**
   * When `true`, disables the input.
   * @default false
   */
  disabled?: boolean

  /** Displays helper text below the input. */
  helpText?: React.ReactNode

  /**
   * The initially-selected array of tags when the component first mounts.
   * If you want a controlled component, use `selectedTags` instead.
   */
  initialTags?: string[]

  /** Label to display above the input. */
  label: string

  /**
   * Visually hides the label while still making it accessible to screen readers.
   * @default false
   */
  labelHidden?: boolean

  /** Called whenever the list of selected tags changes. */
  onSelectedTagsChange?: (tags: string[]) => void

  /** Called when the input loses focus. */
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void

  /** Placeholder text to display when no tags are selected. */
  placeholder?: string

  /**
   * Array of currently-selected tags.
   * If provided, the input becomes a controlled component.
   */
  selectedTags?: string[]

  /**
   * List of suggestions displayed in the dropdown.
   * @default []
   */
  suggestions?: string[]

  /** Element to render between selected tags. */
  separatorNode?: React.ReactNode

  /**
   * Limits the number of suggestions displayed.
   * @default 10
   */
  suggestionsMaxEntries?: number

  /**
   * Max height of the suggestion dropdown.
   * @default '600px'
   */
  suggestionsMaxHeight?: string

  /**
   * When true, the suggestion dropdown will be hidden.
   * @default false
   */
  disableSuggestions?: boolean

  /**
   * Defines the input's behavior when Enter is pressed.
   * @default "createNewTag"
   */
  defaultAction?: 'createNewTag' | 'selectBestMatch'

  /**
   * When true, the user must select from suggestions.
   * @default false
   */
  disableAddingNewTags?: boolean

  /**
   * Text to display in the "create new option" entry.
   * @default "Create option "
   */
  creatableOptionText?: string

  /**
   * Validation function for tags before they are added.
   * Return null if valid, or an error message string if invalid.
   */
  validate?: (value: string) => string | null

  /** An optional ref for the input element. */
  inputRef?: React.Ref<HTMLInputElement | null>

  /** Error message to display below the input. */
  errorMessage?: string

  /**
   * When true, allows pasting comma-separated tags.
   * @default false
   */
  enableCommaSeparatedPaste?: boolean

  /**
   * Prefix shown before a tag option while typing.
   * @default '"'
   */
  tagPrefix?: string

  /**
   * Suffix shown after a tag option while typing.
   * @default '"'
   */
  tagSuffix?: string
}

export type TCreateNewTagOption = {
  type: 'create'
}
