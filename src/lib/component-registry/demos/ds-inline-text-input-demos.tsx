import DSInlineTextInput from '@/design-system/DSInlineTextInput/DSInlineTextInput'
import DSInlineTextInputDollar from '@/design-system/DSInlineTextInput/Variants/DSInlineTextInputDollar/DSInlineTextInputDollar'
import DSInlineTextInputPercentage from '@/design-system/DSInlineTextInput/Variants/DSInlineTextInputPercentage/DSInlineTextInputPercentage'
import DSText from '@/design-system/DSText/DSText'
import {useState} from 'react'

export function DSInlineTextInputDefaultDemo() {
  const [text, setText] = useState('Acme Corp')
  const [dollars, setDollars] = useState('1234.56')
  const [percent, setPercent] = useState('25')
  const [errorText, setErrorText] = useState('')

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
          Default
        </DSText>
        <div style={{marginTop: 8}}>
          <DSInlineTextInput
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Enter name"
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          With prefix
        </DSText>
        <div style={{marginTop: 8}}>
          <DSInlineTextInput
            value={text}
            onChange={e => setText(e.target.value)}
            prefix="#"
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Dollar variant
        </DSText>
        <div style={{marginTop: 8}}>
          <DSInlineTextInputDollar
            value={dollars}
            onChange={e => setDollars(e.target.value)}
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Percentage variant
        </DSText>
        <div style={{marginTop: 8}}>
          <DSInlineTextInputPercentage
            value={percent}
            onChange={e => setPercent(e.target.value)}
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Error state
        </DSText>
        <div style={{marginTop: 8}}>
          <DSInlineTextInput
            value={errorText}
            onChange={e => setErrorText(e.target.value)}
            placeholder="Invalid value"
            errorMessage="This field is required"
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Disabled
        </DSText>
        <div style={{marginTop: 8}}>
          <DSInlineTextInput value="Cannot edit" disabled />
        </div>
      </div>
    </div>
  )
}
