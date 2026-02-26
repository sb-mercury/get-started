import DSText from '@/design-system/DSText/DSText'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {
  faAlt,
  faAngleUp,
  faArrowDown,
  faArrowLeft,
  faArrowRight,
  faArrowTurnDownLeft,
  faArrowUp,
  faCommand,
  faOption,
  faSlashForward,
} from '@fortawesome/pro-regular-svg-icons'
import {faWindow as faWindows} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import styles from './DSKeyboardKey.module.css'

type TSupportedKeyboardTextKeys =
  | 'escape'
  | 'enter'
  | 'shift'
  | 'option'
  | 'alt'
  | 'ctrl'
  | '@'

const supportedTextKeys: TSupportedKeyboardTextKeys[] = [
  'escape',
  'enter',
  'shift',
  'option',
  'alt',
  'ctrl',
  '@',
]

type TTextKey = TSupportedKeyboardTextKeys | {content: string; label: string}

type TSupportedKeyboardIconKeys =
  | 'arrowUp'
  | 'arrowDown'
  | 'arrowLeft'
  | 'arrowRight'
  | 'forwardSlash'
  | 'enter'
  | 'option'
  | 'alt'
  | 'ctrl'
  | 'command'
  | 'windows'

type IconKeyMap = {
  [K in TSupportedKeyboardIconKeys]: {
    icon: IconDefinition
    label: string
  }
}

const iconKeys: IconKeyMap = {
  arrowUp: {icon: faArrowUp, label: 'Up arrow key'},
  arrowDown: {
    icon: faArrowDown,
    label: 'Down arrow key',
  },
  arrowLeft: {
    icon: faArrowLeft,
    label: 'Left arrow key',
  },
  arrowRight: {
    icon: faArrowRight,
    label: 'Right arrow key',
  },
  forwardSlash: {
    icon: faSlashForward,
    label: 'Forward slash key',
  },
  enter: {
    icon: faArrowTurnDownLeft,
    label: 'Enter or Return key',
  },
  option: {icon: faOption, label: 'Option key'},
  alt: {icon: faAlt, label: 'Alt key'},
  ctrl: {icon: faAngleUp, label: 'Control key'},
  command: {icon: faCommand, label: 'Command key'},
  windows: {icon: faWindows, label: 'Windows key'},
}

type TIconKey = TSupportedKeyboardIconKeys | {content: IconDefinition; label: string}

const capitalizeFirstLetter = (word: string) =>
  word.charAt(0).toUpperCase() + word.slice(1)

const supportedTextKeySet: ReadonlySet<string> = new Set(supportedTextKeys)

const isSupportedTextKey = (key: TTextKey): key is TSupportedKeyboardTextKeys =>
  typeof key === 'string' && supportedTextKeySet.has(key)

const isSupportedIconKey = (key: TIconKey): key is TSupportedKeyboardIconKeys =>
  typeof key === 'string' && Object.prototype.hasOwnProperty.call(iconKeys, key)

function renderTextKey(key: TTextKey) {
  if (isSupportedTextKey(key)) {
    const label = `${capitalizeFirstLetter(key)} key`
    return (
      <>
        <p className={styles.visuallyHidden}>{label}</p>
        <DSText className={styles.text} size="tiny" title={label}>
          {capitalizeFirstLetter(key)}
        </DSText>
      </>
    )
  }

  return (
    <>
      <p className={styles.visuallyHidden}>{key.label}</p>
      <DSText className={styles.text} size="tiny" title={key.label}>
        {key.content}
      </DSText>
    </>
  )
}

function renderIconKey(key: TIconKey) {
  if (isSupportedIconKey(key)) {
    return (
      <>
        <p className={styles.visuallyHidden}>{iconKeys[key].label}</p>
        <FontAwesomeIcon
          icon={iconKeys[key].icon}
          className={styles.icon}
          size="xs"
          title={iconKeys[key].label}
        />
      </>
    )
  }

  return (
    <>
      <p className={styles.visuallyHidden}>{key.label}</p>
      <FontAwesomeIcon
        icon={key.content}
        className={styles.icon}
        size="xs"
        title={key.label}
      />
    </>
  )
}

interface DSKeyboardKeyBaseProps {
  className?: string
  onInvertedBackground?: boolean
}

type DSKeyboardKeyProps =
  | (DSKeyboardKeyBaseProps & {
      keyType: 'text'
      keyboardKey: TTextKey
    })
  | (DSKeyboardKeyBaseProps & {
      keyType: 'icon'
      keyboardKey: TIconKey
    })

const DSKeyboardKey = ({
  className,
  keyType,
  keyboardKey,
  onInvertedBackground = false,
}: DSKeyboardKeyProps) => (
  <div
    className={classnames(
      styles.wrapper,
      onInvertedBackground && styles.onInvertedBackground,
      keyType === 'text' && styles.textKey,
      keyType === 'icon' && styles.iconKey,
      className,
    )}
  >
    {keyType === 'text' && renderTextKey(keyboardKey)}
    {keyType === 'icon' && renderIconKey(keyboardKey)}
  </div>
)

DSKeyboardKey.displayName = 'DSKeyboardKey'

export type {
  TTextKey as DSKeyboardKeyTextKey,
  TIconKey as DSKeyboardKeyIconKey,
  TSupportedKeyboardTextKeys,
  TSupportedKeyboardIconKeys,
  DSKeyboardKeyProps,
}

export default DSKeyboardKey
