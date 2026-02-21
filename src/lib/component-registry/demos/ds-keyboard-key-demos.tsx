import DSKeyboardKey from '@/design-system/DSKeyboardKey/DSKeyboardKey'

export function DSKeyboardKeyDefaultDemo() {
  const textKeys = [
    'escape',
    'enter',
    'shift',
    'option',
    'alt',
    'ctrl',
    '@',
  ] as const

  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Text Keys
        </span>
        <div className="flex flex-wrap items-center gap-3">
          {textKeys.map(key => (
            <DSKeyboardKey key={key} keyType="text" keyboardKey={key} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Custom Text Key
        </span>
        <div className="flex items-center gap-3">
          <DSKeyboardKey
            keyType="text"
            keyboardKey={{
              content: 'Tab',
              label: 'Tab key',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export function DSKeyboardKeyIconDemo() {
  const iconKeyNames = [
    'arrowUp',
    'arrowDown',
    'arrowLeft',
    'arrowRight',
    'forwardSlash',
    'enter',
    'option',
    'alt',
    'ctrl',
    'command',
    'windows',
  ] as const

  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Icon Keys
        </span>
        <div className="flex flex-wrap items-center gap-3">
          {iconKeyNames.map(key => (
            <DSKeyboardKey key={key} keyType="icon" keyboardKey={key} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function DSKeyboardKeyInvertedDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-4"
      style={{
        backgroundColor: 'var(--ds-background-inverted)',
        borderRadius: 'var(--ds-border-radius-medium)',
      }}
    >
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{
            color: 'var(--ds-text-on-inverted)',
          }}
        >
          On Inverted Background
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <DSKeyboardKey keyType="text" keyboardKey="shift" onInvertedBackground />
          <DSKeyboardKey keyType="icon" keyboardKey="command" onInvertedBackground />
          <DSKeyboardKey keyType="icon" keyboardKey="enter" onInvertedBackground />
          <DSKeyboardKey keyType="text" keyboardKey="escape" onInvertedBackground />
        </div>
      </div>
    </div>
  )
}

export const dsKeyboardKeyVariantComponents: Record<string, React.ComponentType> = {
  'Text Keys': DSKeyboardKeyDefaultDemo,
  'Icon Keys': DSKeyboardKeyIconDemo,
  Inverted: DSKeyboardKeyInvertedDemo,
}
