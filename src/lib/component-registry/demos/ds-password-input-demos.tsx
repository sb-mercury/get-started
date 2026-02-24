import DSPasswordInput from '@/design-system/DSPasswordInput/DSPasswordInput'
import DSText from '@/design-system/DSText/DSText'
import {useState} from 'react'

export function DSPasswordInputDefaultDemo() {
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [errorPassword, setErrorPassword] = useState('')

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        maxWidth: 400,
      }}
    >
      <div>
        <DSText size="body-default-demi" tag="p">
          Current password (login)
        </DSText>
        <DSPasswordInput
          label="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete="current-password"
          placeholder="Enter your password"
        />
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          New password (signup)
        </DSText>
        <DSPasswordInput
          label="New password"
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
          autoComplete="new-password"
          placeholder="Create a password"
        />
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Error state
        </DSText>
        <DSPasswordInput
          label="Password"
          value={errorPassword}
          onChange={e => setErrorPassword(e.target.value)}
          autoComplete="current-password"
          errorMessage="Password must be at least 8 characters"
        />
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Disabled
        </DSText>
        <DSPasswordInput
          label="Password"
          value="supersecret"
          autoComplete="current-password"
          disabled
        />
      </div>
    </div>
  )
}
