import {Separator} from '@/components/ui/separator'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSCard from '@/design-system/DSCard/DSCard'
import {
  componentRegistry,
  dsButtonVariantComponents,
  dsCheckboxVariantComponents,
  dsChipDSVariantComponents,
  dsComboboxVariantComponents,
  dsDefaultInputErrorVariantComponents,
  dsInputLabelVariantComponents,
  dsKeyboardKeyVariantComponents,
  dsLoadingIndicatorVariantComponents,
  dsModalVariantComponents,
  dsPageHeaderVariantComponents,
  dsPaymentCardVariantComponents,
  dsRadioGroupVariantComponents,
  dsSegmentedControlVariantComponents,
  dsSelectVariantComponents,
  dsTabBarVariantComponents,
  dsTableDetailPanelVariantComponents,
  dsTableToolbarVariantComponents,
  dsTableVariantComponents,
  dsTextAreaVariantComponents,
  dsTextInputVariantComponents,
  dsTextVariantComponents,
  dsToastVariantComponents,
  dsTooltipVariantComponents,
  getComponentById,
  iconVariantComponents,
  inlineComboboxVariantComponents,
  monthlySummaryVariantComponents,
  type ComponentInfo,
} from '@/lib/component-registry'
import {Link, useParams} from 'react-router-dom'

export function ComponentDetail() {
  const {componentId} = useParams<{componentId: string}>()

  if (!componentId) {
    return (
      <div className="ds-page-stack">
        <div>
          <h1 className="text-title-main">Component Not Found</h1>
          <p className="text-body text-muted-foreground mt-2">
            No component ID provided.
          </p>
          <Link
            to="/components"
            className="text-primary hover:underline mt-4 inline-block"
          >
            ← Back to Components
          </Link>
        </div>
      </div>
    )
  }

  const component = getComponentById(componentRegistry, componentId)

  if (!component) {
    return (
      <div className="ds-page-stack">
        <div>
          <h1 className="text-title-main">Component Not Found</h1>
          <p className="text-body text-muted-foreground mt-2">
            Component "{componentId}" does not exist.
          </p>
          <Link
            to="/components"
            className="text-primary hover:underline mt-4 inline-block"
          >
            ← Back to Components
          </Link>
        </div>
      </div>
    )
  }

  const renderComponentPreview = (info: ComponentInfo) => {
    const Component = info.component

    return (
      <DSCard key={info.name} className="ds-card overflow-hidden" noHover>
        <div data-slot="card-header" className="ds-card-header bg-muted/50 border-b">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <div
                  data-slot="card-title"
                  className="ds-card-title text-title-secondary"
                >
                  {info.name}
                </div>
                <DSBadge badgeType="pearl" label={info.category} />
              </div>
              <p className="text-body-sm text-muted-foreground">
                {info.description}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 text-tiny text-muted-foreground">
            <span className="text-tiny-demi">Used in:</span>
            {info.usedIn.map((file, idx) => (
              <DSBadge key={idx} badgeType="neutral" label={file} />
            ))}
          </div>
        </div>

        <div data-slot="card-content" className="ds-card-content p-6 ds-page-stack">
          {info.variants.map((variant, idx) => {
            // For components with stateful demos, use the variant-specific demo component
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            let VariantComponent: React.ComponentType<any> = Component
            if (info.name === 'DSTable') {
              VariantComponent = dsTableVariantComponents[variant.name] || Component
            } else if (info.name === 'DSTableDetailPanel') {
              VariantComponent =
                dsTableDetailPanelVariantComponents[variant.name] || Component
            } else if (info.name === 'InlineCombobox') {
              VariantComponent =
                inlineComboboxVariantComponents[variant.name] || Component
            } else if (info.name === 'DSTableToolbar') {
              VariantComponent =
                dsTableToolbarVariantComponents[variant.name] || Component
            } else if (info.name === 'DSButton') {
              VariantComponent = dsButtonVariantComponents[variant.name] || Component
            } else if (info.name === 'MonthlySummary') {
              VariantComponent =
                monthlySummaryVariantComponents[variant.name] || Component
            } else if (info.name === 'DSTextInput') {
              VariantComponent =
                dsTextInputVariantComponents[variant.name] || Component
            } else if (info.name === 'DSCombobox') {
              VariantComponent =
                dsComboboxVariantComponents[variant.name] || Component
            } else if (info.name === 'DSCheckbox') {
              VariantComponent =
                dsCheckboxVariantComponents[variant.name] || Component
            } else if (info.name === 'DSRadioGroup') {
              VariantComponent =
                dsRadioGroupVariantComponents[variant.name] || Component
            } else if (info.name === 'Icon') {
              VariantComponent = iconVariantComponents[variant.name] || Component
            } else if (info.name === 'DSSelect') {
              VariantComponent = dsSelectVariantComponents[variant.name] || Component
            } else if (info.name === 'DSSegmentedControl') {
              VariantComponent =
                dsSegmentedControlVariantComponents[variant.name] || Component
            } else if (info.name === 'DSChip') {
              VariantComponent = dsChipDSVariantComponents[variant.name] || Component
            } else if (info.name === 'DSTextArea') {
              VariantComponent =
                dsTextAreaVariantComponents[variant.name] || Component
            } else if (info.name === 'DSText') {
              VariantComponent = dsTextVariantComponents[variant.name] || Component
            } else if (info.name === 'DSInputLabel') {
              VariantComponent =
                dsInputLabelVariantComponents[variant.name] || Component
            } else if (info.name === 'DSDefaultInputError') {
              VariantComponent =
                dsDefaultInputErrorVariantComponents[variant.name] || Component
            } else if (info.name === 'DSLoadingIndicator') {
              VariantComponent =
                dsLoadingIndicatorVariantComponents[variant.name] || Component
            } else if (info.name === 'DSKeyboardKey') {
              VariantComponent =
                dsKeyboardKeyVariantComponents[variant.name] || Component
            } else if (info.name === 'DSTabBar') {
              VariantComponent = dsTabBarVariantComponents[variant.name] || Component
            } else if (info.name === 'DSPageHeader') {
              VariantComponent =
                dsPageHeaderVariantComponents[variant.name] || Component
            } else if (info.name === 'DSPaymentCard') {
              VariantComponent =
                dsPaymentCardVariantComponents[variant.name] || Component
            } else if (info.name === 'DSToast') {
              VariantComponent = dsToastVariantComponents[variant.name] || Component
            } else if (info.name === 'DSModal') {
              VariantComponent = dsModalVariantComponents[variant.name] || Component
            } else if (info.name === 'DSTooltip') {
              VariantComponent =
                dsTooltipVariantComponents[variant.name] || Component
            }

            return (
              <div key={idx}>
                <div className="mb-3">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-label-demi">{variant.name}</h4>
                  </div>
                  <p className="text-tiny text-muted-foreground">
                    {variant.description}
                  </p>
                </div>

                {/* Component Preview */}
                <div className="rounded-lg border bg-background p-4 overflow-x-auto">
                  {info.name === 'TopNav' ? (
                    <div className="scale-75 origin-top-left w-[133.33%]">
                      <Component {...variant.props} />
                    </div>
                  ) : info.name === 'DSTable' ||
                    info.name === 'InlineCombobox' ||
                    info.name === 'DSTableToolbar' ||
                    info.name === 'DSButton' ||
                    info.name === 'MonthlySummary' ||
                    info.name === 'DSTextInput' ||
                    info.name === 'DSCombobox' ||
                    info.name === 'DSCheckbox' ||
                    info.name === 'DSRadioGroup' ||
                    info.name === 'Icon' ||
                    info.name === 'DSSelect' ||
                    info.name === 'DSSegmentedControl' ||
                    info.name === 'DSChip' ||
                    info.name === 'DSTextArea' ||
                    info.name === 'DSText' ||
                    info.name === 'DSInputLabel' ||
                    info.name === 'DSDefaultInputError' ||
                    info.name === 'DSLoadingIndicator' ||
                    info.name === 'DSKeyboardKey' ||
                    info.name === 'DSTabBar' ||
                    info.name === 'DSToast' ||
                    info.name === 'DSModal' ||
                    info.name === 'DSTooltip' ||
                    info.name === 'DSPageHeader' ||
                    info.name === 'DSPaymentCard' ? (
                    <VariantComponent />
                  ) : (
                    <Component {...variant.props} />
                  )}
                </div>

                {idx < info.variants.length - 1 && <Separator className="mt-6" />}
              </div>
            )
          })}
        </div>
      </DSCard>
    )
  }

  return (
    <div className="ds-page-stack">
      {/* Page Header */}
      <div className="border-b border-border pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <Link
              to="/components"
              className="text-body-sm text-muted-foreground hover:text-foreground mb-2 inline-block"
            >
              ← Back to Components
            </Link>
            <h1 className="text-title-main">{component.name}</h1>
          </div>
        </div>
      </div>

      {/* Component Preview */}
      {renderComponentPreview(component)}
    </div>
  )
}
