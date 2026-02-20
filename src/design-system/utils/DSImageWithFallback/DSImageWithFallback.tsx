import {Icon} from '@/components/ui/icon'
import {faImageSlash} from '@/icons'
import {useState} from 'react'

export interface IDSImageWithFallbackProps {
  src: string
  imgHTMLAttributes?: React.ImgHTMLAttributes<HTMLImageElement>
  fallback?: React.ReactNode
}

const DefaultFallback = () => (
  <Icon
    icon={faImageSlash}
    aria-label="Image did not load"
    style={{color: 'var(--ds-icon-tertiary)'}}
  />
)

const DSImageWithFallback = ({
  src,
  imgHTMLAttributes,
  fallback,
}: IDSImageWithFallbackProps) => {
  const [useFallback, setUseFallback] = useState(false)

  const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    imgHTMLAttributes?.onError?.(event)
    setUseFallback(true)
  }

  if (useFallback || !src) {
    return <>{fallback ?? <DefaultFallback />}</>
  }

  return (
    <img
      {...imgHTMLAttributes}
      src={src}
      alt={imgHTMLAttributes?.alt ?? ''}
      onError={handleError}
    />
  )
}

export default DSImageWithFallback
