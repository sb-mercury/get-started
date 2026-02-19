import * as d3 from 'd3'
import React, {useCallback, useEffect, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {useAppStore} from '../store'
import type {Cadence, GradientSettings, GradientSettingsMoneyIn} from '../types'
import CadenceDropdown from './CadenceDropdown'
import ChartOptionsDropdown from './ChartOptionsDropdown'
import GradientCard from './GradientCard'
import GradientCardMoneyIn from './GradientCardMoneyIn'

interface CashFlowData {
  month: string
  moneyIn: number
  moneyOut: number
}

interface CashFlowBarChartProps {
  data?: CashFlowData[]
  width?: number
  height?: number
  cadence?: Cadence
  onCadenceChange?: (cadence: Cadence) => void
  selectionStart?: Date
  selectionEnd?: Date
  gradientSettingsMoneyOut?: GradientSettings
  gradientSettingsMoneyIn?: GradientSettingsMoneyIn
  categoryLabel?: string
  showMiniTimeline?: boolean
}

interface TooltipData {
  x: number
  y: number
  category: string
  moneyIn: number
  moneyOut: number
}

const defaultData: CashFlowData[] = [
  {month: 'Jan', moneyIn: 10500, moneyOut: -5000},
  {month: 'Feb', moneyIn: 8000, moneyOut: -9500},
  {month: 'Mar', moneyIn: 8000, moneyOut: -5500},
  {month: 'Apr', moneyIn: 7000, moneyOut: -8500},
  {month: 'May', moneyIn: 10000, moneyOut: -11000},
  {month: 'Jun', moneyIn: 7000, moneyOut: -7000},
  {month: 'Jul', moneyIn: 10500, moneyOut: -5500},
  {month: 'Aug', moneyIn: 9500, moneyOut: -6000},
  {month: 'Sep', moneyIn: 9000, moneyOut: -10000},
]

const CashFlowBarChart: React.FC<CashFlowBarChartProps> = ({
  data = defaultData,
  width,
  height = 480,
  cadence = 'monthly',
  onCadenceChange,
  selectionStart,
  selectionEnd,
  gradientSettingsMoneyOut,
  gradientSettingsMoneyIn,
  categoryLabel = 'Month',
  showMiniTimeline = true,
}) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const deltaLineSvgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const gradientContainerMoneyOutRef = useRef<HTMLDivElement>(null)
  const gradientContainerMoneyInRef = useRef<HTMLDivElement>(null)
  const gradientRootsRef = useRef<Array<ReturnType<typeof createRoot>>>([])
  const [dimensions, setDimensions] = useState({width: 800, height: 480})
  const [tooltip, setTooltip] = useState<TooltipData | null>(null)
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null)

  const chartOptions = useAppStore(s => s.chartOptions)

  const updateDimensions = useCallback(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth
      setDimensions({
        width: width || containerWidth,
        height: height,
      })
    }
  }, [width, height])

  useEffect(() => {
    updateDimensions()

    let resizeTimeout: ReturnType<typeof setTimeout>
    const debouncedResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(updateDimensions, 150)
    }

    window.addEventListener('resize', debouncedResize)
    return () => {
      window.removeEventListener('resize', debouncedResize)
      clearTimeout(resizeTimeout)
    }
  }, [updateDimensions])

  useEffect(() => {
    return () => {
      gradientRootsRef.current.forEach(root => {
        try {
          root.unmount()
        } catch {
          // Ignore unmount errors
        }
      })
    }
  }, [])

  useEffect(() => {
    const svgElement = svgRef.current
    const gradientOutElement = gradientContainerMoneyOutRef.current
    const gradientInElement = gradientContainerMoneyInRef.current

    if (!svgElement || !data.length) return

    const safeRemoveChildren = (element: Element | null) => {
      if (!element) return
      try {
        while (element.firstChild) {
          element.removeChild(element.firstChild)
        }
      } catch {
        // Ignore DOM manipulation errors
      }
    }

    safeRemoveChildren(svgElement)

    const margin = {top: 20, right: 40, bottom: 50, left: 80}
    const chartWidth = dimensions.width - margin.left - margin.right
    const chartHeight = dimensions.height - margin.top - margin.bottom

    const svg = d3
      .select(svgElement)
      .attr('width', dimensions.width)
      .attr('height', dimensions.height)

    const chart = svg
      .append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`)

    const xScale = d3
      .scaleBand()
      .domain(data.map(d => d.month))
      .range([0, chartWidth])
      .padding(0.3)

    const maxValue =
      d3.max(data, d => Math.max(Math.abs(d.moneyIn), Math.abs(d.moneyOut))) || 15000
    const scaledMaxValue = maxValue * 1.3
    const yScale = d3
      .scaleLinear()
      .domain([-scaledMaxValue, scaledMaxValue])
      .range([chartHeight, 0])

    const tickCount = 6
    const customTicks = d3.ticks(-scaledMaxValue, scaledMaxValue, tickCount)
    const zeroLineY = yScale(0)
    const tickPositions = customTicks.map(tick => yScale(tick))

    const dotSpacing = 20
    const dotRadius = 1

    for (let x = 0; x <= chartWidth; x += dotSpacing) {
      for (let y = 0; y <= chartHeight; y += dotSpacing) {
        const isYAxisRow = tickPositions.some(
          tickY => Math.abs(y - tickY) < dotSpacing / 2,
        )
        const isZeroLine = Math.abs(y - zeroLineY) < dotSpacing / 2

        chart
          .append('circle')
          .attr('cx', x)
          .attr('cy', y)
          .attr('r', dotRadius)
          .style('fill', isYAxisRow ? '#9ca3af' : '#e5e7eb')
          .style('opacity', isZeroLine ? 0 : isYAxisRow ? 0.8 : 0.4)
      }
    }

    const yAxisLabels = d3
      .axisLeft(yScale)
      .tickFormat(d => {
        const val = d as number
        const absVal = Math.abs(val)
        const formattedVal = absVal >= 1000 ? `$${absVal / 1000}K` : `$${absVal}`
        return val < 0 ? `-${formattedVal}` : formattedVal
      })
      .tickValues(customTicks)

    chart
      .append('g')
      .attr('class', 'y-axis')
      .call(yAxisLabels)
      .selectAll('text')
      .style('font-family', 'var(--ds-font-family-text)')
      .style('font-size', '12px')
      .style('fill', '#6b7280')
      .style('text-anchor', 'start')
      .attr('x', -75)

    chart.select('.y-axis .domain').remove()
    chart.selectAll('.y-axis .tick line').remove()

    const xAxis = d3.axisBottom(xScale).tickSize(0)

    chart
      .append('g')
      .attr('class', 'x-axis')
      .attr('transform', `translate(0, ${chartHeight + 24})`)
      .call(xAxis)
      .selectAll('text')
      .style('font-family', 'var(--ds-font-family-text)')
      .style('font-size', '12px')
      .style('fill', '#6b7280')

    chart.select('.x-axis .domain').remove()

    data.forEach(d => {
      const x = xScale(d.month)!
      const barWidth = xScale.bandwidth()

      const moneyInAbs = Math.abs(d.moneyIn)
      const moneyOutAbs = Math.abs(d.moneyOut)
      const moneyInIsLarger = moneyInAbs >= moneyOutAbs

      if (d.moneyIn > 0) {
        const barHeight = Math.abs(yScale(d.moneyIn) - yScale(0))
        // Cap radius to half the bar height to prevent malformed paths
        const radius = Math.min(6, barHeight / 2)

        const pathData = `
          M ${x} ${yScale(0)}
          L ${x} ${yScale(d.moneyIn) + radius}
          Q ${x} ${yScale(d.moneyIn)} ${x + radius} ${yScale(d.moneyIn)}
          L ${x + barWidth - radius} ${yScale(d.moneyIn)}
          Q ${x + barWidth} ${yScale(d.moneyIn)} ${x + barWidth} ${yScale(d.moneyIn) + radius}
          L ${x + barWidth} ${yScale(0)}
          Z
        `

        if (gradientSettingsMoneyIn) {
          chart
            .append('rect')
            .attr('class', `gradient-bar-money-in-placeholder`)
            .attr('data-bar-index', d.month)
            .attr('x', x)
            .attr('y', yScale(d.moneyIn))
            .attr('width', barWidth)
            .attr('height', barHeight)
            .attr('rx', radius)
            .style('opacity', 0)
        } else {
          chart
            .append('path')
            .attr('class', 'bar-money-in')
            .attr('data-month', d.month)
            .attr('d', pathData)
            .style('fill', moneyInIsLarger ? '#b6a8ff' : '#d1d5db')
            .style('opacity', 1)
            .style('transition', 'opacity 0.2s ease')
        }
      }

      if (d.moneyOut < 0) {
        const barHeight = Math.abs(yScale(d.moneyOut) - yScale(0))
        // Cap radius to half the bar height to prevent malformed paths
        const radius = Math.min(6, barHeight / 2)

        const pathData = `
          M ${x} ${yScale(0)}
          L ${x} ${yScale(d.moneyOut) - radius}
          Q ${x} ${yScale(d.moneyOut)} ${x + radius} ${yScale(d.moneyOut)}
          L ${x + barWidth - radius} ${yScale(d.moneyOut)}
          Q ${x + barWidth} ${yScale(d.moneyOut)} ${x + barWidth} ${yScale(d.moneyOut) - radius}
          L ${x + barWidth} ${yScale(0)}
          Z
        `

        if (gradientSettingsMoneyOut) {
          chart
            .append('rect')
            .attr('class', `gradient-bar-money-out-placeholder`)
            .attr('data-bar-index', d.month)
            .attr('x', x)
            .attr('y', yScale(0))
            .attr('width', barWidth)
            .attr('height', barHeight)
            .attr('rx', radius)
            .style('opacity', 0)
        } else {
          chart
            .append('path')
            .attr('class', 'bar-money-out')
            .attr('data-month', d.month)
            .attr('d', pathData)
            .style('fill', !moneyInIsLarger ? '#1e1b4b' : '#d1d5db')
            .style('opacity', 1)
            .style('transition', 'opacity 0.2s ease')
        }
      }
    })

    data.forEach(d => {
      const x = xScale(d.month)!
      const barWidth = xScale.bandwidth()

      const topY = d.moneyIn > 0 ? yScale(d.moneyIn) : yScale(0)
      const bottomY = d.moneyOut < 0 ? yScale(d.moneyOut) : yScale(0)
      const fullHeight = bottomY - topY

      chart
        .append('rect')
        .attr('class', 'hover-rect')
        .attr('x', x)
        .attr('y', topY)
        .attr('width', barWidth)
        .attr('height', fullHeight)
        .style('fill', 'transparent')
        .style('cursor', 'pointer')
        .on('mouseenter', function (event: MouseEvent) {
          const rect = (
            event.currentTarget as SVGRectElement
          ).getBoundingClientRect()
          const containerRect = containerRef.current?.getBoundingClientRect()
          if (containerRect) {
            setTooltip({
              x: rect.left - containerRect.left + barWidth / 2,
              y: topY + margin.top - 10,
              category: d.month,
              moneyIn: d.moneyIn,
              moneyOut: d.moneyOut,
            })
          }
          setHoveredMonth(d.month)
        })
        .on('mouseleave', function () {
          setTooltip(null)
          setHoveredMonth(null)
        })
    })

    chart
      .append('line')
      .attr('x1', 0)
      .attr('x2', chartWidth)
      .attr('y1', yScale(0))
      .attr('y2', yScale(0))
      .style('stroke', '#374151')
      .style('stroke-width', 1)
      .style('opacity', 0.4)

    gradientRootsRef.current.forEach(root => {
      try {
        root.unmount()
      } catch {
        // Ignore unmount errors
      }
    })
    gradientRootsRef.current = []

    safeRemoveChildren(gradientOutElement)
    safeRemoveChildren(gradientInElement)

    if (gradientSettingsMoneyOut && gradientOutElement) {
      const gradientContainer = d3.select(gradientOutElement)

      data.forEach(d => {
        if (d.moneyOut < 0) {
          const x = xScale(d.month)!
          const barWidth = xScale.bandwidth()
          const barHeight = Math.abs(yScale(d.moneyOut) - yScale(0))
          const topPosition = margin.top + yScale(0)
          // Cap radius to half the bar height to prevent clipping
          const radius = Math.min(6, barHeight / 2)

          const cardContainer = gradientContainer
            .append('div')
            .attr('data-month', d.month)
            .attr('class', 'gradient-bar-money-out')
            .style('position', 'absolute')
            .style('left', `${margin.left + x}px`)
            .style('top', `${topPosition}px`)
            .style('width', `${barWidth}px`)
            .style('height', `${barHeight}px`)
            .style('overflow', 'hidden')
            .style('border-radius', `0 0 ${radius}px ${radius}px`)
            .style('transition', 'opacity 0.2s ease')
            .node()

          if (cardContainer) {
            const root = createRoot(cardContainer)
            gradientRootsRef.current.push(root)
            root.render(
              <GradientCard
                width={barWidth}
                height={barHeight}
                baseColor={gradientSettingsMoneyOut.baseColor}
                topGlowColor={gradientSettingsMoneyOut.topGlowColor}
                bottomGlowColor={gradientSettingsMoneyOut.bottomGlowColor}
                topGlowOpacity={gradientSettingsMoneyOut.topGlowOpacity}
                bottomGlowOpacity={gradientSettingsMoneyOut.bottomGlowOpacity}
                topBlurIntensity={gradientSettingsMoneyOut.topBlurIntensity}
                bottomBlurIntensity={gradientSettingsMoneyOut.bottomBlurIntensity}
                topGlowSize={gradientSettingsMoneyOut.topGlowSize}
                bottomGlowSize={gradientSettingsMoneyOut.bottomGlowSize}
                topGlowOffset={gradientSettingsMoneyOut.topGlowOffset}
                bottomGlowOffset={gradientSettingsMoneyOut.bottomGlowOffset}
              />,
            )
          }
        }
      })
    }

    if (gradientSettingsMoneyIn && gradientInElement) {
      const gradientContainer = d3.select(gradientInElement)

      data.forEach(d => {
        if (d.moneyIn > 0) {
          const x = xScale(d.month)!
          const barWidth = xScale.bandwidth()
          const barHeight = Math.abs(yScale(d.moneyIn) - yScale(0))
          const topPosition = margin.top + yScale(d.moneyIn)
          // Cap radius to half the bar height to prevent clipping
          const radius = Math.min(6, barHeight / 2)

          const cardContainer = gradientContainer
            .append('div')
            .attr('data-month', d.month)
            .attr('class', 'gradient-bar-money-in')
            .style('position', 'absolute')
            .style('left', `${margin.left + x}px`)
            .style('top', `${topPosition}px`)
            .style('width', `${barWidth}px`)
            .style('height', `${barHeight}px`)
            .style('overflow', 'hidden')
            .style('border-radius', `${radius}px ${radius}px 0 0`)
            .style('transition', 'opacity 0.2s ease')
            .node()

          if (cardContainer) {
            const root = createRoot(cardContainer)
            gradientRootsRef.current.push(root)
            root.render(
              <GradientCardMoneyIn
                width={barWidth}
                height={barHeight}
                topGradientColor={gradientSettingsMoneyIn.topGradientColor}
                bottomGradientColor={gradientSettingsMoneyIn.bottomGradientColor}
                topGlowColor={gradientSettingsMoneyIn.topGlowColor}
                bottomGlowColor={gradientSettingsMoneyIn.bottomGlowColor}
                topGlowOpacity={gradientSettingsMoneyIn.topGlowOpacity}
                bottomGlowOpacity={gradientSettingsMoneyIn.bottomGlowOpacity}
                topBlurIntensity={gradientSettingsMoneyIn.topBlurIntensity}
                bottomBlurIntensity={gradientSettingsMoneyIn.bottomBlurIntensity}
                topGlowSize={gradientSettingsMoneyIn.topGlowSize}
                bottomGlowSize={gradientSettingsMoneyIn.bottomGlowSize}
                topGlowOffset={gradientSettingsMoneyIn.topGlowOffset}
                bottomGlowOffset={gradientSettingsMoneyIn.bottomGlowOffset}
              />,
            )
          }
        }
      })
    }

    return () => {
      gradientRootsRef.current.forEach(root => {
        try {
          root.unmount()
        } catch {
          // Ignore unmount errors
        }
      })
      gradientRootsRef.current = []

      safeRemoveChildren(svgElement)
      safeRemoveChildren(gradientOutElement)
      safeRemoveChildren(gradientInElement)
    }
  }, [
    data,
    dimensions,
    gradientSettingsMoneyOut,
    gradientSettingsMoneyIn,
    categoryLabel,
  ])

  // Delta line effect
  useEffect(() => {
    const svgElement = deltaLineSvgRef.current
    if (!svgElement || !data.length) return

    const clearDeltaLine = () => {
      try {
        while (svgElement.firstChild) {
          svgElement.removeChild(svgElement.firstChild)
        }
      } catch {
        // Ignore DOM manipulation errors
      }
    }

    clearDeltaLine()

    if (!chartOptions.showCashflowLine) return clearDeltaLine

    const margin = {top: 20, right: 40, bottom: 50, left: 80}
    const chartWidth = dimensions.width - margin.left - margin.right
    const chartHeight = dimensions.height - margin.top - margin.bottom

    const svg = d3
      .select(svgElement)
      .attr('width', dimensions.width)
      .attr('height', dimensions.height)

    const chart = svg
      .append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`)

    const xScale = d3
      .scaleBand()
      .domain(data.map(d => d.month))
      .range([0, chartWidth])
      .padding(0.3)

    const maxValue =
      d3.max(data, d => Math.max(Math.abs(d.moneyIn), Math.abs(d.moneyOut))) || 15000
    const scaledMaxValue = maxValue * 1.3
    const yScale = d3
      .scaleLinear()
      .domain([-scaledMaxValue, scaledMaxValue])
      .range([chartHeight, 0])

    const deltaData = data.map(d => ({
      month: d.month,
      delta: d.moneyIn + d.moneyOut,
    }))

    const defs = svg.append('defs')

    // Use chart group coordinate system (0 to chartHeight)
    const zeroY = yScale(0)
    const topY = 0
    const bottomY = chartHeight

    const lineGradient = defs
      .append('linearGradient')
      .attr('id', 'delta-line-gradient')
      .attr('gradientUnits', 'userSpaceOnUse')
      .attr('x1', 0)
      .attr('y1', topY)
      .attr('x2', 0)
      .attr('y2', bottomY)

    const zeroLinePercent = ((zeroY - topY) / (bottomY - topY)) * 100

    // Blue for positive values (above zero line, which is visually ABOVE in SVG coords)
    lineGradient.append('stop').attr('offset', '0%').attr('stop-color', '#4F46E5')

    // Subtle gradient transition around zero line
    lineGradient
      .append('stop')
      .attr('offset', `${Math.max(0, zeroLinePercent - 2)}%`)
      .attr('stop-color', '#4F46E5')

    lineGradient
      .append('stop')
      .attr('offset', `${Math.min(100, zeroLinePercent + 2)}%`)
      .attr('stop-color', '#E879A9')

    // Red/pink for negative values (below zero line)
    lineGradient.append('stop').attr('offset', '100%').attr('stop-color', '#BE3A5C')

    const lineGenerator = d3
      .line<{month: string; delta: number}>()
      .x(d => (xScale(d.month) || 0) + xScale.bandwidth() / 2)
      .y(d => yScale(d.delta))
      .curve(d3.curveLinear)

    chart
      .append('path')
      .datum(deltaData)
      .attr('class', 'delta-line')
      .attr('fill', 'none')
      .attr('stroke', 'url(#delta-line-gradient)')
      .attr('stroke-width', 2)
      .attr('d', lineGenerator)

    deltaData.forEach(d => {
      const x = (xScale(d.month) || 0) + xScale.bandwidth() / 2
      const y = yScale(d.delta)
      const isPositive = d.delta >= 0
      const dotColor = isPositive ? '#4F46E5' : '#BE3A5C'

      chart
        .append('circle')
        .attr('class', 'delta-dot-bg')
        .attr('cx', x)
        .attr('cy', y)
        .attr('r', 4)
        .style('fill', 'white')

      chart
        .append('circle')
        .attr('class', 'delta-dot')
        .attr('cx', x)
        .attr('cy', y)
        .attr('r', 2)
        .style('fill', dotColor)
    })

    return clearDeltaLine
  }, [data, dimensions, chartOptions.showCashflowLine])

  // Hover opacity effect
  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)

    svg.selectAll('.bar-money-in, .bar-money-out').each(function () {
      const element = d3.select(this)
      const month = element.attr('data-month')
      if (hoveredMonth === null) {
        element.style('opacity', 1)
      } else {
        element.style('opacity', month === hoveredMonth ? 1 : 0.1)
      }
    })

    if (gradientContainerMoneyOutRef.current) {
      d3.select(gradientContainerMoneyOutRef.current)
        .selectAll('.gradient-bar-money-out')
        .each(function () {
          const element = d3.select(this)
          const month = element.attr('data-month')
          if (hoveredMonth === null) {
            element.style('opacity', 1)
          } else {
            element.style('opacity', month === hoveredMonth ? 1 : 0.1)
          }
        })
    }

    if (gradientContainerMoneyInRef.current) {
      d3.select(gradientContainerMoneyInRef.current)
        .selectAll('.gradient-bar-money-in')
        .each(function () {
          const element = d3.select(this)
          const month = element.attr('data-month')
          if (hoveredMonth === null) {
            element.style('opacity', 1)
          } else {
            element.style('opacity', month === hoveredMonth ? 1 : 0.1)
          }
        })
    }
  }, [hoveredMonth])

  // Generate mini timeline months - show relevant months based on selection
  const miniTimelineMonths = React.useMemo(() => {
    const months: {label: string; date: Date; isSelected: boolean; year: number}[] =
      []
    const startDate = selectionStart || new Date()
    const endDate = selectionEnd || new Date()

    // Determine the year range to show
    const startYear = startDate.getFullYear()
    const endYear = endDate.getFullYear()

    // Show months from start year to end year, plus buffer months on each side
    for (let year = startYear; year <= endYear; year++) {
      for (let i = 0; i < 12; i++) {
        const date = new Date(year, i, 1)
        const monthLabel = date.toLocaleString('default', {month: 'short'})
        const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0)
        const monthStart = new Date(date.getFullYear(), date.getMonth(), 1)
        const isInSelection = monthEnd >= startDate && monthStart <= endDate
        months.push({label: monthLabel, date, isSelected: isInSelection, year})
      }
    }

    return months
  }, [selectionStart, selectionEnd])

  // Format selection range for display
  const selectionRangeText = React.useMemo(() => {
    if (!selectionStart || !selectionEnd) return ''
    const startStr = selectionStart.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
    const endStr = selectionEnd.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
    return `${startStr} - ${endStr}`
  }, [selectionStart, selectionEnd])

  return (
    <div style={{backgroundColor: 'white'}} ref={containerRef}>
      {/* Mini Timeline */}
      {showMiniTimeline && (
        <div style={{marginBottom: '16px', position: 'relative'}}>
          <div
            className="flex items-center justify-end"
            style={{
              position: 'relative',
              gap: '0px',
            }}
          >
            {/* Month labels with selection highlight */}
            {miniTimelineMonths.map((month, index) => {
              const isFirstSelected =
                month.isSelected &&
                (index === 0 || !miniTimelineMonths[index - 1].isSelected)
              const isLastSelected =
                month.isSelected &&
                (index === miniTimelineMonths.length - 1 ||
                  !miniTimelineMonths[index + 1].isSelected)

              return (
                <div
                  key={`${month.year}-${month.label}`}
                  style={{
                    position: 'relative',
                  }}
                >
                  {/* Selection badge - positioned above the first selected month */}
                  {isFirstSelected && selectionRangeText && (
                    <div
                      className="text-tiny rounded-md"
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '-6px',
                        transform: 'translateY(-100%)',
                        backgroundColor: 'var(--ds-purple-magic-600)',
                        color: 'white',
                        padding: '4px 10px',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        zIndex: 10,
                      }}
                    >
                      {selectionRangeText}
                    </div>
                  )}
                  <div
                    className="text-tiny"
                    style={{
                      padding: '6px 10px',
                      color: month.isSelected ? 'white' : 'var(--ds-neutral-base-400)',
                      backgroundColor: month.isSelected
                        ? 'var(--ds-purple-magic-600)'
                        : 'transparent',
                      borderRadius:
                        isFirstSelected && isLastSelected
                          ? 'var(--ds-border-radius-round)'
                          : isFirstSelected
                            ? 'var(--ds-border-radius-round) 0 0 var(--ds-border-radius-round)'
                            : isLastSelected
                              ? '0 var(--ds-border-radius-round) var(--ds-border-radius-round) 0'
                              : '0',
                      fontWeight: month.isSelected ? 500 : 400,
                      transition: 'all 0.15s ease',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {month.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Legend with Frequency Dropdown and Chart Options */}
      <div
        className="flex items-center justify-between"
        style={{marginBottom: '24px'}}
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div
              className="rounded-sm"
              style={{
                width: '12px',
                height: '12px',
                backgroundColor:
                  gradientSettingsMoneyIn?.topGradientColor || '#b6a8ff',
              }}
            />
            <span
              className="text-body-sm"
              style={{fontWeight: 500, color: 'var(--ds-neutral-base-700)'}}
            >
              Money In
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="rounded-sm"
              style={{
                width: '12px',
                height: '12px',
                backgroundColor: gradientSettingsMoneyOut?.baseColor || '#1e1b4b',
              }}
            />
            <span
              className="text-body-sm"
              style={{fontWeight: 500, color: 'var(--ds-neutral-base-700)'}}
            >
              Money Out
            </span>
          </div>
          {chartOptions.showCashflowLine && (
            <div className="flex items-center gap-2">
              <div
                className="rounded-full"
                style={{
                  width: '12px',
                  height: '2px',
                  background: 'linear-gradient(90deg, #4F46E5 50%, #BE3A5C 50%)',
                }}
              />
              <span
                className="text-body-sm"
                style={{fontWeight: 500, color: 'var(--ds-neutral-base-700)'}}
              >
                Delta
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {onCadenceChange && (
            <CadenceDropdown
              value={cadence}
              onChange={onCadenceChange}
              selectionStart={selectionStart}
              selectionEnd={selectionEnd}
            />
          )}
          <ChartOptionsDropdown />
        </div>
      </div>

      {/* Chart */}
      <div className="w-full relative">
        <style>{`
          .bars-hidden .bar-money-in,
          .bars-hidden .bar-money-out {
            display: none !important;
          }
        `}</style>
        <svg
          ref={svgRef}
          className={`w-full h-auto ${!chartOptions.showBars ? 'bars-hidden' : ''}`}
          style={{minWidth: '600px'}}
        />
        <div
          ref={gradientContainerMoneyOutRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            display: chartOptions.showBars ? 'block' : 'none',
          }}
        />
        <div
          ref={gradientContainerMoneyInRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            display: chartOptions.showBars ? 'block' : 'none',
          }}
        />
        <svg
          ref={deltaLineSvgRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            minWidth: '600px',
          }}
        />
        {/* Tooltip */}
        {tooltip && (
          <div
            className="absolute pointer-events-none"
            style={{
              left: tooltip.x,
              top: tooltip.y,
              transform: 'translate(-50%, -100%)',
              zIndex: 50,
            }}
          >
            <div
              className="rounded-md"
              style={{
                backgroundColor: 'var(--ds-neutral-base-800)',
                color: 'white',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                padding: '8px 12px',
                whiteSpace: 'nowrap',
              }}
            >
              <div
                className="text-tiny"
                style={{
                  fontWeight: 500,
                  color: 'var(--ds-neutral-base-300)',
                  marginBottom: '6px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {categoryLabel}: {tooltip.category}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-body-sm">
                  <div
                    className="rounded-sm flex-shrink-0"
                    style={{
                      width: '8px',
                      height: '8px',
                      backgroundColor:
                        gradientSettingsMoneyIn?.topGradientColor || '#b6a8ff',
                    }}
                  />
                  <span style={{color: 'var(--ds-neutral-base-400)'}}>Money In:</span>
                  <span style={{fontWeight: 500, color: 'var(--ds-green-magic-400)'}}>
                    $
                    {Math.abs(tooltip.moneyIn).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-body-sm">
                  <div
                    className="rounded-sm flex-shrink-0"
                    style={{
                      width: '8px',
                      height: '8px',
                      backgroundColor:
                        gradientSettingsMoneyOut?.baseColor || '#1e1b4b',
                    }}
                  />
                  <span style={{color: 'var(--ds-neutral-base-400)'}}>Money Out:</span>
                  <span style={{fontWeight: 500, color: 'var(--ds-red-magic-400)'}}>
                    –$
                    {Math.abs(tooltip.moneyOut).toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>
              {/* Tooltip arrow */}
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  bottom: 0,
                  transform: 'translateX(-50%) translateY(100%)',
                  width: 0,
                  height: 0,
                  borderLeft: '6px solid transparent',
                  borderRight: '6px solid transparent',
                  borderTop: '6px solid var(--ds-neutral-base-800)',
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CashFlowBarChart
