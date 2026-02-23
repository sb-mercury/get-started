import DSBulkActionIsland from '@/design-system/DSBulkActionIsland/DSBulkActionIsland'
import DSButton from '@/design-system/DSButton/DSButton'
import DSText from '@/design-system/DSText/DSText'
import {useState} from 'react'

export const DSBulkActionIslandDefaultDemo = () => {
  const [count, setCount] = useState(0)

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
      <DSText size="body-default-demi" tag="p">
        Click to select items (island appears at bottom)
      </DSText>
      <div style={{display: 'flex', gap: 8}}>
        <DSButton
          variant={{style: 'secondary', size: 'small'}}
          onClick={() => setCount(c => c + 1)}
        >
          Select +1
        </DSButton>
        <DSButton
          variant={{style: 'secondary', size: 'small'}}
          onClick={() => setCount(c => Math.max(0, c - 1))}
        >
          Deselect -1
        </DSButton>
        <DSButton
          variant={{style: 'tertiary', size: 'small'}}
          onClick={() => setCount(5)}
        >
          Set to 5
        </DSButton>
      </div>

      <DSBulkActionIsland
        selectedBulkItemName="transaction"
        bulkItemSelectedCount={count}
        description={count > 3 ? 'across multiple accounts' : undefined}
        buttons={
          <>
            <DSButton variant={{style: 'primary', size: 'small'}} onClick={() => {}}>
              Categorize
            </DSButton>
            <DSButton
              variant={{style: 'secondary', size: 'small'}}
              onClick={() => {}}
            >
              Export
            </DSButton>
          </>
        }
        onClearSelection={() => setCount(0)}
      />
    </div>
  )
}
