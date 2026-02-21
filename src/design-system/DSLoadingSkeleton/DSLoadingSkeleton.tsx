/**
 * Design System — LoadingSkeleton
 * Migrated from mercury-web/src/design-system/DSLoadingSkeleton/
 *
 * Renders customizable skeleton placeholders (circle, rectangle, custom).
 * Loading keyframe animation inlined from token mixins.
 */
import classnames from 'classnames'
import styles from './DSLoadingSkeleton.module.css'

interface IDSLoadingSkeletonBaseProps {
  className?: string
  pulse?: boolean
}

type TRectangleProps = {
  type: 'rectangle'
  height: number | string
  width: number | string
}

type TCircleProps = {
  type: 'circle'
  diameter: number
}

type TCustomProps = {
  type: 'custom'
  className: string
}

type TLoadingSkeletonShapeProps = TRectangleProps | TCircleProps | TCustomProps

const DSLoadingSkeleton = ({
  className,
  pulse = false,
  ...props
}: IDSLoadingSkeletonBaseProps & TLoadingSkeletonShapeProps) => {
  const {type} = props

  const skeletonHeight =
    type === 'circle'
      ? props.diameter
      : type === 'rectangle'
        ? props.height
        : undefined

  const skeletonWidth =
    type === 'circle'
      ? props.diameter
      : type === 'rectangle'
        ? props.width
        : undefined

  return (
    <div
      className={classnames(
        styles.loadingSkeleton,
        type === 'circle' && styles.circleSkeleton,
        type === 'rectangle' && styles.rectangleSkeleton,
        pulse && styles.animateLoadingPulse,
        className,
      )}
      style={{
        height: skeletonHeight,
        width: skeletonWidth,
      }}
    />
  )
}

DSLoadingSkeleton.displayName = 'DSLoadingSkeleton'

export default DSLoadingSkeleton
