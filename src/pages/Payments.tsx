import DSButton from '@/design-system/DSButton/DSButton'
import DSPageHeader from '@/design-system/DSPageHeader/DSPageHeader'
import {useFlow} from '@/features/flows'
import {faPaperPlane} from '@fortawesome/pro-regular-svg-icons'
import {faArrowUpFromLine} from '@fortawesome/pro-solid-svg-icons'

export function Payments() {
  const {open} = useFlow()

  return (
    <div className="ds-page-stack">
      <DSPageHeader
        title="Payments"
        alternateControl={
          <DSButton
            variant={{
              style: 'tertiary',
              size: 'small',
              icon: {icon: faPaperPlane, side: 'left'},
            }}
            onClick={() => open('send-money')}
          >
            Send money
          </DSButton>
        }
        mainControl={
          <DSButton
            variant={{
              style: 'secondary',
              size: 'small',
              icon: {icon: faArrowUpFromLine, side: 'left'},
            }}
            onClick={() => open('bill-pay-upload')}
          >
            Upload bill
          </DSButton>
        }
      />
    </div>
  )
}
