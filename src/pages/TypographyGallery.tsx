import DSText from '@/design-system/DSText/DSText'

export function TypographyGallery() {
  return (
    <div className="space-y-12">
      <DSText size="title-hero" tag="h1" className="mb-2">
        Typography System
      </DSText>
      <DSText size="body-large" tag="p" className="mb-12 opacity-70">
        Complete typography styles from the Figma Design System using Arcadia font
        family
      </DSText>

      {/* Title Styles */}
      <section className="mb-16">
        <DSText size="title-secondary" tag="h2" className="mb-6">
          Title Styles
        </DSText>

        <div className="space-y-8">
          <div className="border-l-4 border-[var(--ds-purple-magic-600)] pl-6 py-4 bg-[var(--ds-neutral-base-100)] rounded">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-tiny-demi opacity-60">title-hero</span>
              <span className="text-tiny opacity-40">34px / 44px · Display 380</span>
            </div>
            <DSText size="title-hero" tag="div">
              The quick brown fox jumps over the lazy dog
            </DSText>
          </div>

          <div className="border-l-4 border-[var(--ds-purple-magic-600)] pl-6 py-4 bg-[var(--ds-neutral-base-100)] rounded">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-tiny-demi opacity-60">title-main</span>
              <span className="text-tiny opacity-40">28px / 36px · Display 380</span>
            </div>
            <DSText size="title-main" tag="div">
              The quick brown fox jumps over the lazy dog
            </DSText>
          </div>

          <div className="border-l-4 border-[var(--ds-purple-magic-600)] pl-6 py-4 bg-[var(--ds-neutral-base-100)] rounded">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-tiny-demi opacity-60">title-secondary</span>
              <span className="text-tiny opacity-40">19px / 28px · Text 400</span>
            </div>
            <DSText size="title-secondary" tag="div">
              The quick brown fox jumps over the lazy dog
            </DSText>
          </div>

          <div className="border-l-4 border-[var(--ds-purple-magic-600)] pl-6 py-4 bg-[var(--ds-neutral-base-100)] rounded">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-tiny-demi opacity-60">title-minor</span>
              <span className="text-tiny opacity-40">17px / 28px · Text 400</span>
            </div>
            <DSText size="title-minor" tag="div">
              The quick brown fox jumps over the lazy dog
            </DSText>
          </div>

          <div className="border-l-4 border-[var(--ds-purple-magic-600)] pl-6 py-4 bg-[var(--ds-neutral-base-100)] rounded">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-tiny-demi opacity-60">title-eyebrow</span>
              <span className="text-tiny opacity-40">
                12px / 24px · Text 480 · Uppercase · 1px tracking
              </span>
            </div>
            <DSText size="title-eyebrow" tag="div">
              The quick brown fox jumps over the lazy dog
            </DSText>
          </div>
        </div>
      </section>

      {/* Body Styles */}
      <section className="mb-16">
        <DSText size="title-secondary" tag="h2" className="mb-6">
          Body Text Styles
        </DSText>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">body-large</span>
                <span className="text-tiny opacity-40">17px / 28px · 400</span>
              </div>
              <DSText size="body-large" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>

            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">body-large-demi</span>
                <span className="text-tiny opacity-40">17px / 28px · 480</span>
              </div>
              <DSText size="body-large-demi" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--ds-border-default)] p-4 rounded bg-blue-50 dark:bg-blue-950/20">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">
                  body-default (DEFAULT)
                </span>
                <span className="text-tiny opacity-40">15px / 24px · 400</span>
              </div>
              <DSText size="body-default" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>

            <div className="border border-[var(--ds-border-default)] p-4 rounded bg-blue-50 dark:bg-blue-950/20">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">body-default-demi</span>
                <span className="text-tiny opacity-40">15px / 24px · 480</span>
              </div>
              <DSText size="body-default-demi" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">body-secondary</span>
                <span className="text-tiny opacity-40">14px / 20px · 400</span>
              </div>
              <DSText size="body-secondary" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>

            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">
                  body-secondary-demi
                </span>
                <span className="text-tiny opacity-40">14px / 20px · 480</span>
              </div>
              <DSText size="body-secondary-demi" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>
          </div>
        </div>
      </section>

      {/* Label & Small Text */}
      <section className="mb-16">
        <DSText size="title-secondary" tag="h2" className="mb-6">
          Labels & Small Text
        </DSText>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">label</span>
                <span className="text-tiny opacity-40">
                  13px / 20px · 400 · 0.1px tracking
                </span>
              </div>
              <DSText size="label" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>

            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">label-demi</span>
                <span className="text-tiny opacity-40">
                  13px / 20px · 480 · 0.2px tracking
                </span>
              </div>
              <DSText size="label-demi" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">tiny</span>
                <span className="text-tiny opacity-40">
                  12px / 20px · 400 · 0.2px tracking
                </span>
              </div>
              <DSText size="tiny" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>

            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">tiny-demi</span>
                <span className="text-tiny opacity-40">
                  12px / 20px · 480 · 0.2px tracking
                </span>
              </div>
              <DSText size="tiny-demi" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">cent</span>
                <span className="text-tiny opacity-40">11px / 20px · 400</span>
              </div>
              <DSText size="cent" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>

            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">cent-demi</span>
                <span className="text-tiny opacity-40">11px / 20px · 480</span>
              </div>
              <DSText size="cent-demi" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">micro</span>
                <span className="text-tiny opacity-40">
                  10px / 20px · 400 · Uppercase · 0.2px tracking
                </span>
              </div>
              <DSText size="micro" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>

            <div className="border border-[var(--ds-border-default)] p-4 rounded">
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-tiny-demi opacity-60">micro-demi</span>
                <span className="text-tiny opacity-40">
                  10px / 20px · 480 · Uppercase · 0.2px tracking
                </span>
              </div>
              <DSText size="micro-demi" tag="div">
                The quick brown fox jumps over the lazy dog
              </DSText>
            </div>
          </div>
        </div>
      </section>

      {/* Underlined Variants */}
      <section className="mb-16">
        <DSText size="title-secondary" tag="h2" className="mb-6">
          Underlined Variants
        </DSText>

        <div className="space-y-4">
          <div className="border border-[var(--ds-border-default)] p-4 rounded">
            <DSText size="body-large" underline tag="div">
              Body Large Underline - Great for emphasized links
            </DSText>
          </div>
          <div className="border border-[var(--ds-border-default)] p-4 rounded">
            <DSText size="body-default" underline tag="div">
              Body Default Underline - Standard link styling
            </DSText>
          </div>
          <div className="border border-[var(--ds-border-default)] p-4 rounded">
            <DSText size="body-secondary" underline tag="div">
              Body Secondary Underline - Compact links
            </DSText>
          </div>
          <div className="border border-[var(--ds-border-default)] p-4 rounded">
            <DSText size="label-demi" underline tag="div">
              Label Demi Underline - Strong small links
            </DSText>
          </div>
        </div>
      </section>

      {/* Real-World Example */}
      <section className="mb-16">
        <DSText size="title-secondary" tag="h2" className="mb-6">
          Real-World Example
        </DSText>

        <div className="border border-[var(--ds-border-default)] rounded-lg p-8 bg-[var(--ds-neutral-base-100)]">
          <DSText size="title-eyebrow" tag="p" className="mb-2">
            Premium Account
          </DSText>
          <DSText size="title-main" tag="h3" className="mb-4">
            Mercury Checking
          </DSText>
          <DSText size="body-default" tag="p" className="mb-6">
            Your primary business checking account with unlimited transactions and no
            monthly fees.
          </DSText>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <DSText size="label" tag="p" className="mb-1">
                Available Balance
              </DSText>
              <DSText size="body-large-demi">$125,750.42</DSText>
            </div>
            <div>
              <DSText size="label" tag="p" className="mb-1">
                Account Number
              </DSText>
              <DSText size="body-secondary">****1234</DSText>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <DSText
              size="body-default"
              underline
              className="text-[var(--ds-purple-magic-600)]"
            >
              View transactions
            </DSText>
            <DSText size="tiny">Last updated today at 2:34 PM</DSText>
          </div>
        </div>
      </section>

      {/* Usage Guide */}
      <section className="mb-16">
        <DSText size="title-secondary" tag="h2" className="mb-6">
          Usage Guide
        </DSText>

        <div className="bg-[var(--ds-neutral-base-100)] p-6 rounded-lg">
          <DSText size="body-default-demi" tag="p" className="mb-4">
            Two ways to use typography:
          </DSText>

          <div className="space-y-6">
            <div>
              <DSText size="label-demi" tag="p" className="mb-2">
                1. Using CSS Classes
              </DSText>
              <pre className="bg-[var(--ds-neutral-base-150)] p-4 rounded text-tiny overflow-x-auto">
                {`<h1 className="text-title-hero">Welcome</h1>
<p className="text-body-default">Standard text</p>
<span className="text-label">Label</span>`}
              </pre>
            </div>

            <div>
              <DSText size="label-demi" tag="p" className="mb-2">
                2. Using DSText Component
              </DSText>
              <pre className="bg-[var(--ds-neutral-base-150)] p-4 rounded text-tiny overflow-x-auto">
                {`import DSText from '@/design-system/DSText/DSText'

<DSText size="title-hero" tag="h1">Welcome</DSText>
<DSText size="body-default" tag="p">Standard text</DSText>
<DSText size="label" tag="label">Label</DSText>
<DSText size="body-default" underline>Underlined</DSText>
<DSText size="body-default" bold>Bold text</DSText>
<DSText size="body-default" color="text-error">Error</DSText>`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="border-t border-[var(--ds-border-default)] pt-8 mt-16">
        <DSText size="body-secondary" tag="p" className="opacity-60">
          For complete documentation, see{' '}
          <code className="text-tiny-demi bg-[var(--ds-neutral-base-150)] px-2 py-1 rounded">
            docs/TYPOGRAPHY.md
          </code>
        </DSText>
      </div>
    </div>
  )
}
