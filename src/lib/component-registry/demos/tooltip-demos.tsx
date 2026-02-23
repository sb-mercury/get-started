import DSButton from '@/design-system/DSButton/DSButton'
import DSText from '@/design-system/DSText/DSText'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {DSTooltipCopyable} from '@/design-system/DSTooltip/DSTooltipCopyable/DSTooltipCopyable'
import DSTooltipHint from '@/design-system/DSTooltip/DSTooltipHint/DSTooltipHint'
import React from 'react'

/* ------------------------------------------------------------------ */
/*  Default — placement demos                                          */
/* ------------------------------------------------------------------ */

export function DSTooltipDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <DSText size="label" color="text-secondary">
        Hover each button to see placement
      </DSText>
      <div className="flex items-center gap-4 flex-wrap" style={{padding: '40px 0'}}>
        <DSTooltip tooltipText="Top placement" tooltipPlacement="top">
          <DSButton variant={{style: 'secondary', size: 'small'}}>Top</DSButton>
        </DSTooltip>

        <DSTooltip tooltipText="Bottom placement" tooltipPlacement="bottom">
          <DSButton variant={{style: 'secondary', size: 'small'}}>Bottom</DSButton>
        </DSTooltip>

        <DSTooltip tooltipText="Left placement" tooltipPlacement="left">
          <DSButton variant={{style: 'secondary', size: 'small'}}>Left</DSButton>
        </DSTooltip>

        <DSTooltip tooltipText="Right placement" tooltipPlacement="right">
          <DSButton variant={{style: 'secondary', size: 'small'}}>Right</DSButton>
        </DSTooltip>
      </div>

      <DSText size="label" color="text-secondary">
        Tooltip with rich content
      </DSText>
      <div style={{padding: '40px 0'}}>
        <DSTooltip
          tooltipText={
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <DSText tag="div" size="label-demi">
                Rich tooltip
              </DSText>
              <DSText tag="div" size="tiny" color="text-secondary">
                Supports ReactNode content
              </DSText>
            </div>
          }
        >
          <DSButton variant={{style: 'primary', size: 'small'}}>
            Rich content
          </DSButton>
        </DSTooltip>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Hint — Icon & UnderlinedText                                       */
/* ------------------------------------------------------------------ */

export function DSTooltipHintDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-default">
          Icon variant
        </DSText>
        <div className="flex items-center gap-2">
          <DSText size="body-default" color="text-default">
            Account balance
          </DSText>
          <DSTooltipHint
            anchor="Icon"
            accessibleLabel="Balance info"
            tooltipText="Your current available balance after pending transactions"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <DSText size="label-demi" color="text-default">
          Underlined text variant
        </DSText>
        <DSText size="body-default" color="text-default">
          Your next payment is due on{' '}
          <DSTooltipHint
            anchor="UnderlinedText"
            tooltipText="Payment will be automatically debited from your primary account"
          >
            March 15, 2026
          </DSTooltipHint>
          .
        </DSText>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Copyable — click-to-copy with status feedback                      */
/* ------------------------------------------------------------------ */

export function DSTooltipCopyableDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <DSText size="label" color="text-secondary">
        Hover to see &ldquo;Copy&rdquo; tooltip, click to copy
      </DSText>
      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <DSText size="label" color="text-secondary">
            Account ID:
          </DSText>
          <DSTooltipCopyable copyText="ABC-123-XYZ">ABC-123-XYZ</DSTooltipCopyable>
        </div>

        <div className="flex items-center gap-2">
          <DSText size="label" color="text-secondary">
            Routing:
          </DSText>
          <DSTooltipCopyable
            copyText="084009519"
            copyMessage="Copy routing number"
            copySuccessMessage="Routing number copied!"
          >
            084009519
          </DSTooltipCopyable>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Variant map                                                        */
/* ------------------------------------------------------------------ */

export const dsTooltipVariantComponents: Record<string, React.ComponentType> = {
  Default: DSTooltipDefaultDemo,
  Hint: DSTooltipHintDemo,
  Copyable: DSTooltipCopyableDemo,
}
