import DSAvatar from '@/design-system/DSAvatar/DSAvatar'
import type {AvatarSize} from '@/design-system/DSAvatar/DSAvatar'

const letterNames = [
  'Acme Corp',
  'Global Industries',
  'Mercury',
  'Stripe',
  'Walmart',
]

const digitNames = ['0x Labs', '4th Wall', '7-Eleven']

const sizes: AvatarSize[] = ['small', 'large']

const sizeLabel: Record<AvatarSize, string> = {
  small: 'Small (28px)',
  large: 'Large (40px)',
  custom: 'Custom',
}

function SizeRow({size, children}: {size: AvatarSize; children: React.ReactNode}) {
  return (
    <div className="flex flex-col gap-2 items-center">
      <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
        {sizeLabel[size]}
      </span>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  )
}

export function DSAvatarAllStatesDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Text Avatars (Letters)
        </span>
        <div className="flex items-center gap-4">
          {sizes.map(size => (
            <SizeRow key={size} size={size}>
              {letterNames.map(n => (
                <DSAvatar key={n} name={n} size={size} />
              ))}
            </SizeRow>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Text Avatars (Digits)
        </span>
        <div className="flex items-center gap-4">
          {sizes.map(size => (
            <SizeRow key={size} size={size}>
              {digitNames.map(n => (
                <DSAvatar key={n} name={n} size={size} />
              ))}
            </SizeRow>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Org Style (Square)
        </span>
        <div className="flex items-center gap-4">
          {sizes.map(size => (
            <SizeRow key={size} size={size}>
              {letterNames.slice(0, 3).map(n => (
                <DSAvatar key={n} name={n} size={size} orgStyle />
              ))}
            </SizeRow>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Image Avatars
        </span>
        <div className="flex items-center gap-4">
          {sizes.map(size => (
            <SizeRow key={size} size={size}>
              <DSAvatar
                avatarSrc="https://i.pravatar.cc/100?u=1"
                name="Jane Doe"
                size={size}
              />
              <DSAvatar
                avatarSrc="https://i.pravatar.cc/100?u=2"
                name="John Smith"
                size={size}
              />
            </SizeRow>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Hover States
        </span>
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-2 items-center">
            <span
              className="text-tiny"
              style={{
                color: 'var(--ds-text-tertiary)',
              }}
            >
              Default
            </span>
            <DSAvatar name="Acme Corp" size="large" />
          </div>
          <div className="flex flex-col gap-2 items-center">
            <span
              className="text-tiny"
              style={{
                color: 'var(--ds-text-tertiary)',
              }}
            >
              Force Hover
            </span>
            <DSAvatar name="Acme Corp" size="large" forceHover />
          </div>
          <div className="flex flex-col gap-2 items-center">
            <span
              className="text-tiny"
              style={{
                color: 'var(--ds-text-tertiary)',
              }}
            >
              No Hover
            </span>
            <DSAvatar name="Acme Corp" size="large" noHover />
          </div>
        </div>
      </div>
    </div>
  )
}

export function DSAvatarTrxSmallDemo() {
  return (
    <div className="flex items-center gap-3">
      {letterNames.map(n => (
        <DSAvatar key={n} name={n} size="small" />
      ))}
    </div>
  )
}

export function DSAvatarTrxLargeDemo() {
  return (
    <div className="flex items-center gap-3">
      {letterNames.map(n => (
        <DSAvatar key={n} name={n} size="large" />
      ))}
    </div>
  )
}

export function DSAvatarRoleDemo() {
  return (
    <div className="flex items-center gap-3">
      <DSAvatar name="Admin User" size="large" />
      <DSAvatar name="Custom Role" size="large" orgStyle />
    </div>
  )
}

export function DSAvatarSpecialDemo() {
  return (
    <div className="flex items-center gap-3">
      <DSAvatar
        avatarSrc="https://i.pravatar.cc/100?u=3"
        name="Mercury"
        size="large"
      />
      <DSAvatar
        avatarSrc="https://i.pravatar.cc/100?u=4"
        name="Merchant"
        size="large"
      />
    </div>
  )
}
