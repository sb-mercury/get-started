import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSCard from '@/design-system/DSCard/DSCard'
import type {Account} from '@/types'

interface AccountCardProps {
  account: Account
  onClick?: () => void
}

export function AccountCard({account, onClick}: AccountCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: account.currency,
    }).format(amount)
  }

  return (
    <DSCard className="ds-account-card" onClick={onClick}>
      <div
        data-slot="card-header"
        className="ds-card-header flex flex-row items-center justify-between pb-2"
      >
        <div
          data-slot="card-title"
          className="ds-card-title text-label-demi text-muted-foreground"
        >
          {account.name}
        </div>
        <DSBadge
          badgeType={account.type === 'treasury' ? 'highlight' : 'pearl'}
          label={account.type}
        />
      </div>
      <div data-slot="card-content" className="ds-card-content">
        <div className="text-title-main">{formatCurrency(account.balance)}</div>
        <p className="text-tiny text-muted-foreground mt-1">
          {account.accountNumber}
        </p>
        {account.apy && (
          <p className="text-tiny mt-2" style={{color: 'var(--ds-green-magic-600)'}}>
            {account.apy}% APY
          </p>
        )}
      </div>
    </DSCard>
  )
}
