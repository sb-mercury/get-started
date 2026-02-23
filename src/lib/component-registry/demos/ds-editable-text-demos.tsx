import DSEditableText from '@/design-system/DSEditableText/DSEditableText'
import DSText from '@/design-system/DSText/DSText'
import {useState} from 'react'

export const DSEditableTextDefaultDemo = () => {
  const [text1, setText1] = useState('Click to edit me')
  const [text2, setText2] = useState('Acme Corporation')
  const [text3, setText3] = useState(
    'This is a longer description that shows the multiline capability of the editable text component.',
  )

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        maxWidth: 500,
      }}
    >
      <div>
        <DSText size="body-default-demi" tag="p">
          Default
        </DSText>
        <div style={{marginTop: 8}}>
          <DSEditableText
            value={text1}
            onSaveText={setText1}
            instructionalText="Enter to save / Esc to cancel"
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Heading style
        </DSText>
        <div style={{marginTop: 8}}>
          <DSEditableText value={text2} onSaveText={setText2} headingStyle />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Multiline
        </DSText>
        <div style={{marginTop: 8}}>
          <DSEditableText
            value={text3}
            onSaveText={setText3}
            multiline
            instructionalText="Enter to save / Esc to cancel"
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          With error
        </DSText>
        <div style={{marginTop: 8}}>
          <DSEditableText
            value="Invalid name"
            onSaveText={() => {}}
            errorMessage="Name cannot contain special characters"
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Secondary text + clear on focus
        </DSText>
        <div style={{marginTop: 8}}>
          <DSEditableText
            value="My Account"
            onSaveText={() => {}}
            secondaryText="Last edited 2 hours ago"
            clearOnFocus
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Read-only (canEdit=false)
        </DSText>
        <div style={{marginTop: 8}}>
          <DSEditableText
            value="This text cannot be edited"
            onSaveText={() => {}}
            canEdit={false}
          />
        </div>
      </div>
    </div>
  )
}
