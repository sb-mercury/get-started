import DSText from '@/design-system/DSText/DSText'
import DSTimezoneTooltip from '@/design-system/DSTimezoneTooltip/DSTimezoneTooltip'

export function DSTimezoneTooltipDefaultDemo() {
  const sampleDate = new Date('2026-02-23T15:30:00Z')

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        maxWidth: 600,
      }}
    >
      <div>
        <DSText size="body-default-demi" tag="p">
          Default (device time + UTC)
        </DSText>
        <div style={{marginTop: 8}}>
          <DSTimezoneTooltip datetime={sampleDate} timezone="America/New_York" />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Custom format
        </DSText>
        <div style={{marginTop: 8}}>
          <DSTimezoneTooltip
            datetime={sampleDate}
            timezone="America/Los_Angeles"
            datetimeFormat="yyyy-MM-dd HH:mm zzz"
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Additional timezones
        </DSText>
        <div style={{marginTop: 8}}>
          <DSTimezoneTooltip
            datetime={sampleDate}
            timezone="Europe/London"
            additionalTimezones={[
              {
                timezone: 'Asia/Tokyo',
                description: 'Tokyo office',
              },
              {
                timezone: 'America/Los_Angeles',
                description: 'SF office',
              },
            ]}
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          Hide relative time
        </DSText>
        <div style={{marginTop: 8}}>
          <DSTimezoneTooltip
            datetime={sampleDate}
            timezone="UTC"
            datetimeFormat="MMM d, yyyy"
            hideRelativeTime
          />
        </div>
      </div>

      <div>
        <DSText size="body-default-demi" tag="p">
          With custom colour and size
        </DSText>
        <div style={{marginTop: 8}}>
          <DSTimezoneTooltip
            datetime={sampleDate}
            timezone="America/New_York"
            color="text-secondary"
            size="label"
          />
        </div>
      </div>
    </div>
  )
}
