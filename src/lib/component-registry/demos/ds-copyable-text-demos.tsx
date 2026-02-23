import DSCopyableText from '@/design-system/DSCopyableText/DSCopyableText'
import DSText from '@/design-system/DSText/DSText'

export const DSCopyableTextDefaultDemo = () => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 400}}>
    <div>
      <DSText size="body-default-demi" tag="p">
        Text value
      </DSText>
      <div style={{marginTop: 8}}>
        <DSCopyableText label="Account number" text="1234567890" />
      </div>
    </div>

    <div>
      <DSText size="body-default-demi" tag="p">
        Link value
      </DSText>
      <div style={{marginTop: 8}}>
        <DSCopyableText
          label="Payment link"
          href="https://app.mercury.com/pay/abc123"
          newTab
        />
      </div>
    </div>

    <div>
      <DSText size="body-default-demi" tag="p">
        Hidden label
      </DSText>
      <div style={{marginTop: 8}}>
        <DSCopyableText label="Routing number" text="021000021" hideLabel />
      </div>
    </div>

    <div>
      <DSText size="body-default-demi" tag="p">
        Long text (truncated)
      </DSText>
      <div style={{marginTop: 8}}>
        <DSCopyableText
          label="API Key"
          text="key_example_a1b2c3d4e5f6g7h8i9j0"
        />
      </div>
    </div>
  </div>
)
