import DSButton, {type DSButtonProps} from '@/design-system/DSButton/DSButton'
import {faPaperclip, faReceipt} from '@/icons'

export interface AttachmentButtonProps extends Omit<
  DSButtonProps,
  'variant' | 'children'
> {
  hasAttachment: boolean
}

/**
 * Attachment button component matching Figma design
 * Shows receipt icon for existing attachments, add icon otherwise
 */
export function AttachmentButton({
  hasAttachment,
  title,
  ...props
}: AttachmentButtonProps) {
  const resolvedTitle =
    title ?? (hasAttachment ? 'View attachment' : 'Add attachment')
  const resolvedAriaLabel = props['aria-label'] ?? resolvedTitle

  return (
    <DSButton
      {...props}
      variant={{
        style: hasAttachment ? 'tertiary' : 'secondary',
        size: 'small',
        icon: {icon: hasAttachment ? faReceipt : faPaperclip, side: 'center'},
      }}
      title={resolvedTitle}
      aria-label={resolvedAriaLabel}
    >
      {resolvedAriaLabel}
    </DSButton>
  )
}
