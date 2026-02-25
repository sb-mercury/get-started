import DSFlex from '@/design-system/DSFlex/DSFlex'
import DSHStack from '@/design-system/DSHStack/DSHStack'
import DSStack from '@/design-system/DSStack/DSStack'
import DSText from '@/design-system/DSText/DSText'
import DSVStack from '@/design-system/DSVStack/DSVStack'

function ColorBox({color, label}: {color: string; label: string}) {
  return (
    <div
      style={{
        backgroundColor: color,
        padding: '12px 16px',
        borderRadius: 'var(--ds-border-radius-medium)',
        minWidth: 60,
        textAlign: 'center',
      }}
    >
      <DSText size="label-demi" color="text-emphasized">
        {label}
      </DSText>
    </div>
  )
}

export function DSFlexDefaultDemo() {
  return (
    <DSStack gap="space-150">
      {/* Basic row */}
      <DSStack gap="space-50">
        <DSText size="label-demi">DSFlex (row, gap, space-between)</DSText>
        <DSFlex
          justifyContent="space-between"
          alignItems="center"
          gap="space-100"
          style={{
            padding: 16,
            border: '1px solid var(--ds-border-emphasized)',
            borderRadius: 'var(--ds-border-radius-medium)',
          }}
        >
          <ColorBox color="var(--ds-background-info)" label="A" />
          <ColorBox color="var(--ds-background-success)" label="B" />
          <ColorBox color="var(--ds-background-warning)" label="C" />
        </DSFlex>
      </DSStack>

      {/* Wrap */}
      <DSStack gap="space-50">
        <DSText size="label-demi">DSFlex (wrap)</DSText>
        <DSFlex
          flexWrap="wrap"
          gap="space-75"
          style={{
            padding: 16,
            border: '1px solid var(--ds-border-emphasized)',
            borderRadius: 'var(--ds-border-radius-medium)',
            maxWidth: 280,
          }}
        >
          {['One', 'Two', 'Three', 'Four', 'Five'].map(label => (
            <ColorBox
              key={label}
              color="var(--ds-background-secondary)"
              label={label}
            />
          ))}
        </DSFlex>
      </DSStack>

      {/* DSStack (vertical) */}
      <DSStack gap="space-50">
        <DSText size="label-demi">DSStack (column by default)</DSText>
        <DSStack
          gap="space-75"
          style={{
            padding: 16,
            border: '1px solid var(--ds-border-emphasized)',
            borderRadius: 'var(--ds-border-radius-medium)',
            maxWidth: 200,
          }}
        >
          <ColorBox color="var(--ds-background-info)" label="First" />
          <ColorBox color="var(--ds-background-success)" label="Second" />
          <ColorBox color="var(--ds-background-warning)" label="Third" />
        </DSStack>
      </DSStack>

      {/* DSHStack */}
      <DSStack gap="space-50">
        <DSText size="label-demi">DSHStack (row + center-aligned)</DSText>
        <DSHStack
          gap="space-100"
          style={{
            padding: 16,
            border: '1px solid var(--ds-border-emphasized)',
            borderRadius: 'var(--ds-border-radius-medium)',
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              backgroundColor: 'var(--ds-background-info)',
            }}
          />
          <DSStack gap="space-25">
            <DSText size="body-default-demi">Title text</DSText>
            <DSText size="body-secondary" color="text-secondary">
              Supporting text
            </DSText>
          </DSStack>
        </DSHStack>
      </DSStack>

      {/* DSVStack */}
      <DSStack gap="space-50">
        <DSText size="label-demi">DSVStack (column + center-aligned)</DSText>
        <DSVStack
          gap="space-75"
          style={{
            padding: 16,
            border: '1px solid var(--ds-border-emphasized)',
            borderRadius: 'var(--ds-border-radius-medium)',
            maxWidth: 240,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              backgroundColor: 'var(--ds-background-success)',
            }}
          />
          <DSText size="body-default-demi">Centered content</DSText>
          <DSText size="body-secondary" color="text-secondary">
            Items align to center
          </DSText>
        </DSVStack>
      </DSStack>
    </DSStack>
  )
}
