import {faImageSlash} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {useState} from 'react'

export interface IDSImageWithFallbackProps {
  src: string
  imgHTMLAttributes?: React.ImgHTMLAttributes<HTMLImageElement>
  fallback?: React.ReactNode
}

const DefaultFallback = () => (
  <FontAwesomeIcon
    icon={faImageSlash}
    aria-label="Image did not load"
    color="var(--ds-icon-tertiary)"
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
