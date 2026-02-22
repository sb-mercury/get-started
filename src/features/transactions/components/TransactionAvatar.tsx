import type {AvatarSize} from '@/design-system/DSAvatar/DSAvatar'
import DSAvatar from '@/design-system/DSAvatar/DSAvatar'

interface TransactionAvatarProps {
  merchant: string
  size?: AvatarSize
}

/**
 * Transaction Avatar component matching Figma design (Trx › [Letter] type)
 * Displays merchant initials in a colored circle based on first character
 *
 * Now uses DSAvatar under the hood for consistent styling across the app.
 */
export function TransactionAvatar({
  merchant,
  size = 'small',
}: TransactionAvatarProps) {
  return <DSAvatar name={merchant} size={size} />
}
