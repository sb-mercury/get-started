import DSMercuryLogo from '@/design-system/DSMercuryLogo/DSMercuryLogo'

export function DSMercuryLogoDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Default Background
        </span>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <DSMercuryLogo variant="icon" />
            <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
              Icon
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <DSMercuryLogo variant="wordmark" />
            <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
              Wordmark
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <DSMercuryLogo variant="iconAndWordmark" />
            <span className="text-tiny" style={{color: 'var(--ds-text-tertiary)'}}>
              Icon + Wordmark
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Inverted Background
        </span>
        <div
          className="flex items-center gap-6 p-4 rounded-lg"
          style={{
            backgroundColor: 'var(--ds-background-inverted)',
          }}
        >
          <DSMercuryLogo variant="icon" backgroundMode="inverted" />
          <DSMercuryLogo variant="wordmark" backgroundMode="inverted" />
          <DSMercuryLogo variant="iconAndWordmark" backgroundMode="inverted" />
        </div>
      </div>
    </div>
  )
}
