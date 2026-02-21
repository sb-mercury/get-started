import DSLoadingSkeleton from '@/design-system/DSLoadingSkeleton/DSLoadingSkeleton'

export function DSLoadingSkeletonDefaultDemo() {
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Rectangle
        </span>
        <div className="flex flex-col gap-3">
          <DSLoadingSkeleton type="rectangle" width="100%" height={16} />
          <DSLoadingSkeleton type="rectangle" width="80%" height={16} />
          <DSLoadingSkeleton type="rectangle" width="60%" height={16} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Circle
        </span>
        <div className="flex items-center gap-3">
          <DSLoadingSkeleton type="circle" diameter={28} />
          <DSLoadingSkeleton type="circle" diameter={40} />
          <DSLoadingSkeleton type="circle" diameter={56} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          With Pulse Animation
        </span>
        <div className="flex flex-col gap-3">
          <DSLoadingSkeleton type="rectangle" width="100%" height={16} pulse />
          <DSLoadingSkeleton type="rectangle" width="80%" height={16} pulse />
          <DSLoadingSkeleton type="rectangle" width="60%" height={16} pulse />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span
          className="text-label-demi"
          style={{color: 'var(--ds-text-secondary)'}}
        >
          Card Placeholder
        </span>
        <div className="flex gap-3 items-start">
          <DSLoadingSkeleton type="circle" diameter={40} pulse />
          <div className="flex flex-col gap-2 flex-1">
            <DSLoadingSkeleton type="rectangle" width="40%" height={14} pulse />
            <DSLoadingSkeleton type="rectangle" width="100%" height={14} pulse />
            <DSLoadingSkeleton type="rectangle" width="70%" height={14} pulse />
          </div>
        </div>
      </div>
    </div>
  )
}
