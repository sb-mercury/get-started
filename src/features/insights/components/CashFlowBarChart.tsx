import noiseTexture from '@/assets/noise-texture.svg'
import * as d3 from 'd3'
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {createRoot} from 'react-dom/client'
import {useAppStore} from '../store'
import type {Cadence, GradientSettings, GradientSettingsMoneyIn} from '../types'
import CadenceDropdown from './CadenceDropdown'
import ChartOptionsDropdown from './ChartOptionsDropdown'
import GradientCard from './GradientCard'
import GradientCardMoneyIn from './GradientCardMoneyIn'

// Animation configuration
const MIN_DURATION = 200 // Fast for tiny bars
const MAX_DURATION = 400 // Cap for very tall bars
const ANIMATION_EASING = d3.easeCubicOut // Smooth, natural feel
const STAGGER_DELAY = 50 // ms delay between bars for cascade effect
const DATA_LOAD_DELAY = 200 // ms delay to simulate data loading

// Calculate animation duration based on travel distance
const calculateDuration = (distance: number, maxDistance: number): number => {
  const ratio = Math.abs(distance) / maxDistance
  return MIN_DURATION + ratio * (MAX_DURATION - MIN_DURATION)
}

const formatXAxisMonthLabel = (raw: string): string => {
  const label = raw.trim()

  // Common formats:
  // - "Jan" (no year)
  // - "Jan 2025" / "Jan '25" / "Jan 25"
  // - "2025-01" (ISO-ish)
  const isoMatch = label.match(/^(\d{4})-(\d{2})$/)
  if (isoMatch) {
    const [, year, monthNum] = isoMatch
    const monthIndex = Math.max(0, Math.min(11, Number(monthNum) - 1))
    const month = new Date(Number(year), monthIndex, 1).toLocaleString('en-US', {
      month: 'short',
    })
    return month === 'Jan' ? `${month} ${year}` : month
  }

  const monthYearMatch = label.match(/^([A-Za-z]+)\s*['’]?\s*(\d{2}|\d{4})$/)
  if (monthYearMatch) {
    const [, monthRaw, yearRaw] = monthYearMatch
    const month = monthRaw
      .slice(0, 3)
      .replace(/^./, c => c.toUpperCase())
      .toLowerCase()
      .replace(/^./, c => c.toUpperCase())
    const year = yearRaw.length === 2 ? `’${yearRaw}` : yearRaw
    return month === 'Jan' ? `${month} ${year}` : month
  }

  return label
}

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
  showLegend?: boolean
  showYAxisLabels?: boolean
  showBars?: boolean
  showCashflowLine?: boolean
  enableHover?: boolean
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

// Helper function to generate bar path for money-in (upward bars)
const generateMoneyInPath = (
  x: number,
  barWidth: number,
  zeroY: number,
  targetY: number,
  maxRadius: number = 6,
): string => {
  const barHeight = Math.abs(targetY - zeroY)
  // For zero or near-zero heights, return a flat line at zero
  if (barHeight < 1) {
    return `M ${x} ${zeroY} L ${x + barWidth} ${zeroY} Z`
  }
  const radius = Math.min(maxRadius, barHeight / 2)

  return `
    M ${x} ${zeroY}
    L ${x} ${targetY + radius}
    Q ${x} ${targetY} ${x + radius} ${targetY}
    L ${x + barWidth - radius} ${targetY}
    Q ${x + barWidth} ${targetY} ${x + barWidth} ${targetY + radius}
    L ${x + barWidth} ${zeroY}
    Z
  `
}

// Helper function to generate bar path for money-out (downward bars)
const generateMoneyOutPath = (
  x: number,
  barWidth: number,
  zeroY: number,
  targetY: number,
  maxRadius: number = 6,
): string => {
  const barHeight = Math.abs(targetY - zeroY)
  // For zero or near-zero heights, return a flat line at zero
  if (barHeight < 1) {
    return `M ${x} ${zeroY} L ${x + barWidth} ${zeroY} Z`
  }
  const radius = Math.min(maxRadius, barHeight / 2)

  return `
    M ${x} ${zeroY}
    L ${x} ${targetY - radius}
    Q ${x} ${targetY} ${x + radius} ${targetY}
    L ${x + barWidth - radius} ${targetY}
    Q ${x + barWidth} ${targetY} ${x + barWidth} ${targetY - radius}
    L ${x + barWidth} ${zeroY}
    Z
  `
}

const CashFlowBarChart: React.FC<CashFlowBarChartProps> = ({
  data = defaultData,
  width,
  height,
  cadence = 'monthly',
  onCadenceChange,
  selectionStart,
  selectionEnd,
  gradientSettingsMoneyOut,
  gradientSettingsMoneyIn,
  categoryLabel = 'Month',
  showMiniTimeline = true,
  showLegend = true,
  showYAxisLabels = true,
  showBars,
  showCashflowLine,
  enableHover = true,
}) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const deltaLineSvgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const chartWrapperRef = useRef<HTMLDivElement>(null)
  const gradientContainerMoneyOutRef = useRef<HTMLDivElement>(null)
  const gradientContainerMoneyInRef = useRef<HTMLDivElement>(null)
  const gradientRootsRef = useRef<Array<ReturnType<typeof createRoot>>>([])
  const lastDimensionsRef = useRef({width: 0, height: 0})
  const chartGroupRef = useRef<d3.Selection<
    SVGGElement,
    unknown,
    null,
    undefined
  > | null>(null)
  const isInitialRenderRef = useRef(true)
  const previousDataRef = useRef<CashFlowData[]>([])
  const [dimensions, setDimensions] = useState({width: 800, height: 480})
  const [tooltip, setTooltip] = useState<TooltipData | null>(null)
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null)

  const chartOptions = useAppStore(s => s.chartOptions)

  // Memoize margin to prevent unnecessary recalculations
  const margin = useMemo(() => ({top: 20, right: 40, bottom: 50, left: 80}), [])

  const updateDimensions = useCallback(() => {
    if (!containerRef.current) return

    const containerWidth = containerRef.current.offsetWidth
    const containerHeight = containerRef.current.offsetHeight

    // Fixed heights for non-chart elements: legend (~56px) + mini timeline (~40px) + padding (24px)
    const legendHeight = showLegend ? 56 : 0
    const miniTimelineHeight = showMiniTimeline ? 40 : 0
    const controlsHeight = legendHeight + miniTimelineHeight + 24

    // Calculate chart height: container height minus controls
    let chartHeight: number
    if (height) {
      chartHeight = height
    } else if (containerHeight > 0) {
      chartHeight = Math.max(200, containerHeight - controlsHeight)
    } else {
      // Fallback
      chartHeight = 400
    }

    const newWidth = width || containerWidth
    const newHeight = chartHeight

    // Only update if dimensions changed significantly (more than 5px) to prevent loops
    const widthDiff = Math.abs(newWidth - lastDimensionsRef.current.width)
    const heightDiff = Math.abs(newHeight - lastDimensionsRef.current.height)

    if (widthDiff > 5 || heightDiff > 5) {
      lastDimensionsRef.current = {width: newWidth, height: newHeight}
      setDimensions({width: newWidth, height: newHeight})
    }
  }, [width, height, showLegend, showMiniTimeline])

  useEffect(() => {
    // Initial dimension update
    updateDimensions()

    let resizeTimeout: ReturnType<typeof setTimeout>
    const debouncedResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(updateDimensions, 100)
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

  // Effect for rendering static chart elements (grid, axes, zero line)
  useEffect(() => {
    const svgElement = svgRef.current
    if (!svgElement) return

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

    const chartWidth = dimensions.width - margin.left - margin.right
    const chartHeight = dimensions.height - margin.top - margin.bottom

    const svg = d3
      .select(svgElement)
      .attr('width', dimensions.width)
      .attr('height', dimensions.height)

    const chart = svg
      .append('g')
      .attr('class', 'chart-group')
      .attr('transform', `translate(${margin.left}, ${margin.top})`)

    // Store reference to chart group for bar updates
    chartGroupRef.current = chart

    // Create scales based on current data (or use defaults for empty data)
    const maxValue =
      data.length > 0
        ? d3.max(data, d => Math.max(Math.abs(d.moneyIn), Math.abs(d.moneyOut))) ||
          15000
        : 15000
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

    // Render dot grid
    const yOffset = zeroLineY % dotSpacing

    const gridGroup = chart.append('g').attr('class', 'grid-group')

    for (let x = 0; x <= chartWidth; x += dotSpacing) {
      for (let y = yOffset; y <= chartHeight; y += dotSpacing) {
        const isYAxisRow = tickPositions.some(
          tickY => Math.abs(y - tickY) < dotSpacing / 2,
        )
        const isZeroLine = Math.abs(y - zeroLineY) < 1

        gridGroup
          .append('circle')
          .attr('cx', x)
          .attr('cy', y)
          .attr('r', dotRadius)
          .style(
            'fill',
            isYAxisRow ? 'var(--ds-neutral-base-400)' : 'var(--ds-neutral-base-300)',
          )
          .style('opacity', isZeroLine ? 0 : isYAxisRow ? 0.8 : 0.4)
      }
    }

    // Render Y-axis labels
    if (showYAxisLabels) {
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
    }

    // Render X-axis (will be updated when data changes)
    const xScale = d3
      .scaleBand()
      .domain(data.map(d => d.month))
      .range([0, chartWidth])
      .padding(0.3)

    const xAxis = d3
      .axisBottom(xScale)
      .tickSize(0)
      .tickFormat(d => formatXAxisMonthLabel(String(d)))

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

    // Render zero line
    chart
      .append('line')
      .attr('class', 'zero-line')
      .attr('x1', 0)
      .attr('x2', chartWidth)
      .attr('y1', yScale(0))
      .attr('y2', yScale(0))
      .style('stroke', 'var(--ds-border-default)')
      .style('stroke-width', 1)

    // Create groups for bars (so they render in correct order)
    chart.append('g').attr('class', 'bars-money-out-group')
    chart.append('g').attr('class', 'bars-money-in-group')
    chart.append('g').attr('class', 'hover-rects-group')

    return () => {
      safeRemoveChildren(svgElement)
      chartGroupRef.current = null
    }
  }, [dimensions, margin, showYAxisLabels, data])

  // Effect for animating bars on data changes
  useEffect(() => {
    const chart = chartGroupRef.current
    const gradientOutElement = gradientContainerMoneyOutRef.current
    const gradientInElement = gradientContainerMoneyInRef.current

    if (!chart || !svgRef.current) return

    const chartWidth = dimensions.width - margin.left - margin.right
    const chartHeight = dimensions.height - margin.top - margin.bottom

    // Create scales
    const xScale = d3
      .scaleBand()
      .domain(data.map(d => d.month))
      .range([0, chartWidth])
      .padding(0.3)

    const maxValue =
      data.length > 0
        ? d3.max(data, d => Math.max(Math.abs(d.moneyIn), Math.abs(d.moneyOut))) ||
          15000
        : 15000
    const scaledMaxValue = maxValue * 1.3
    const yScale = d3
      .scaleLinear()
      .domain([-scaledMaxValue, scaledMaxValue])
      .range([chartHeight, 0])

    const zeroY = yScale(0)
    const barWidth = xScale.bandwidth()
    const shouldAnimate =
      !isInitialRenderRef.current && previousDataRef.current.length > 0

    // Prepare data for money-in bars (only positive values, or all items for exit animation)
    const moneyInData = data.map(d => ({
      ...d,
      hasValue: d.moneyIn > 0,
    }))

    // Prepare data for money-out bars
    const moneyOutData = data.map(d => ({
      ...d,
      hasValue: d.moneyOut < 0,
    }))

    // Update money-in bars with animation
    const moneyInGroup = chart.select<SVGGElement>('.bars-money-in-group')

    if (!gradientSettingsMoneyIn) {
      const moneyInBars = moneyInGroup
        .selectAll<
          SVGPathElement,
          CashFlowData & {hasValue: boolean}
        >('.bar-money-in')
        .data(moneyInData, d => d.month)

      // Enter: new bars start at zero height
      const moneyInEnter = moneyInBars
        .enter()
        .append('path')
        .attr('class', 'bar-money-in')
        .attr('data-month', d => d.month)
        .attr('d', d => {
          const x = xScale(d.month)!
          return generateMoneyInPath(x, barWidth, zeroY, zeroY)
        })
        .style('fill', d => {
          const moneyInIsLarger = Math.abs(d.moneyIn) >= Math.abs(d.moneyOut)
          return moneyInIsLarger ? '#b6a8ff' : '#d1d5db'
        })
        .style('opacity', 1)

      // Animate entrance
      if (shouldAnimate) {
        moneyInEnter
          .transition()
          .delay((_, i) => DATA_LOAD_DELAY + i * STAGGER_DELAY)
          .duration(d => {
            const barHeight = Math.abs(
              yScale((d as {moneyIn: number}).moneyIn) - zeroY,
            )
            return calculateDuration(barHeight, chartHeight)
          })
          .ease(ANIMATION_EASING)
          .attr('d', d => {
            const x = xScale(d.month)!
            const targetY = d.hasValue ? yScale(d.moneyIn) : zeroY
            return generateMoneyInPath(x, barWidth, zeroY, targetY)
          })
      } else {
        moneyInEnter.attr('d', d => {
          const x = xScale(d.month)!
          const targetY = d.hasValue ? yScale(d.moneyIn) : zeroY
          return generateMoneyInPath(x, barWidth, zeroY, targetY)
        })
      }

      // Update: existing bars animate to new height
      const moneyInUpdate = moneyInBars
      if (shouldAnimate) {
        moneyInUpdate
          .transition()
          .delay((_, i) => DATA_LOAD_DELAY + i * STAGGER_DELAY)
          .duration(d => {
            const barHeight = Math.abs(
              yScale((d as {moneyIn: number}).moneyIn) - zeroY,
            )
            return calculateDuration(barHeight, chartHeight)
          })
          .ease(ANIMATION_EASING)
          .attr('d', d => {
            const x = xScale(d.month)!
            const targetY = d.hasValue ? yScale(d.moneyIn) : zeroY
            return generateMoneyInPath(x, barWidth, zeroY, targetY)
          })
          .style('fill', d => {
            const moneyInIsLarger = Math.abs(d.moneyIn) >= Math.abs(d.moneyOut)
            return moneyInIsLarger ? '#b6a8ff' : '#d1d5db'
          })
      } else {
        moneyInUpdate
          .attr('d', d => {
            const x = xScale(d.month)!
            const targetY = d.hasValue ? yScale(d.moneyIn) : zeroY
            return generateMoneyInPath(x, barWidth, zeroY, targetY)
          })
          .style('fill', d => {
            const moneyInIsLarger = Math.abs(d.moneyIn) >= Math.abs(d.moneyOut)
            return moneyInIsLarger ? '#b6a8ff' : '#d1d5db'
          })
      }

      // Exit: bars shrink to zero before being removed
      if (shouldAnimate) {
        moneyInBars
          .exit()
          .transition()
          .delay((_, i) => DATA_LOAD_DELAY + i * STAGGER_DELAY)
          .duration(d => {
            const barHeight = Math.abs(
              yScale((d as {moneyIn: number}).moneyIn) - zeroY,
            )
            return calculateDuration(barHeight, chartHeight)
          })
          .ease(ANIMATION_EASING)
          .attr('d', function () {
            const month = d3.select(this).attr('data-month')
            const x = xScale(month) ?? 0
            return generateMoneyInPath(x, barWidth, zeroY, zeroY)
          })
          .remove()
      } else {
        moneyInBars.exit().remove()
      }
    }

    // Update money-out bars with animation
    const moneyOutGroup = chart.select<SVGGElement>('.bars-money-out-group')

    if (!gradientSettingsMoneyOut) {
      const moneyOutBars = moneyOutGroup
        .selectAll<
          SVGPathElement,
          CashFlowData & {hasValue: boolean}
        >('.bar-money-out')
        .data(moneyOutData, d => d.month)

      // Enter: new bars start at zero height
      const moneyOutEnter = moneyOutBars
        .enter()
        .append('path')
        .attr('class', 'bar-money-out')
        .attr('data-month', d => d.month)
        .attr('d', d => {
          const x = xScale(d.month)!
          return generateMoneyOutPath(x, barWidth, zeroY, zeroY)
        })
        .style('fill', d => {
          const moneyInIsLarger = Math.abs(d.moneyIn) >= Math.abs(d.moneyOut)
          return !moneyInIsLarger ? '#1e1b4b' : '#d1d5db'
        })
        .style('opacity', 1)

      // Animate entrance
      if (shouldAnimate) {
        moneyOutEnter
          .transition()
          .delay((_, i) => DATA_LOAD_DELAY + i * STAGGER_DELAY)
          .duration(d => {
            const barHeight = Math.abs(
              yScale((d as {moneyOut: number}).moneyOut) - zeroY,
            )
            return calculateDuration(barHeight, chartHeight)
          })
          .ease(ANIMATION_EASING)
          .attr('d', d => {
            const x = xScale(d.month)!
            const targetY = d.hasValue ? yScale(d.moneyOut) : zeroY
            return generateMoneyOutPath(x, barWidth, zeroY, targetY)
          })
      } else {
        moneyOutEnter.attr('d', d => {
          const x = xScale(d.month)!
          const targetY = d.hasValue ? yScale(d.moneyOut) : zeroY
          return generateMoneyOutPath(x, barWidth, zeroY, targetY)
        })
      }

      // Update: existing bars animate to new height
      const moneyOutUpdate = moneyOutBars
      if (shouldAnimate) {
        moneyOutUpdate
          .transition()
          .delay((_, i) => DATA_LOAD_DELAY + i * STAGGER_DELAY)
          .duration(d => {
            const barHeight = Math.abs(
              yScale((d as {moneyOut: number}).moneyOut) - zeroY,
            )
            return calculateDuration(barHeight, chartHeight)
          })
          .ease(ANIMATION_EASING)
          .attr('d', d => {
            const x = xScale(d.month)!
            const targetY = d.hasValue ? yScale(d.moneyOut) : zeroY
            return generateMoneyOutPath(x, barWidth, zeroY, targetY)
          })
          .style('fill', d => {
            const moneyInIsLarger = Math.abs(d.moneyIn) >= Math.abs(d.moneyOut)
            return !moneyInIsLarger ? '#1e1b4b' : '#d1d5db'
          })
      } else {
        moneyOutUpdate
          .attr('d', d => {
            const x = xScale(d.month)!
            const targetY = d.hasValue ? yScale(d.moneyOut) : zeroY
            return generateMoneyOutPath(x, barWidth, zeroY, targetY)
          })
          .style('fill', d => {
            const moneyInIsLarger = Math.abs(d.moneyIn) >= Math.abs(d.moneyOut)
            return !moneyInIsLarger ? '#1e1b4b' : '#d1d5db'
          })
      }

      // Exit: bars shrink to zero before being removed
      if (shouldAnimate) {
        moneyOutBars
          .exit()
          .transition()
          .delay((_, i) => DATA_LOAD_DELAY + i * STAGGER_DELAY)
          .duration(d => {
            const barHeight = Math.abs(
              yScale((d as {moneyOut: number}).moneyOut) - zeroY,
            )
            return calculateDuration(barHeight, chartHeight)
          })
          .ease(ANIMATION_EASING)
          .attr('d', function () {
            const month = d3.select(this).attr('data-month')
            const x = xScale(month) ?? 0
            return generateMoneyOutPath(x, barWidth, zeroY, zeroY)
          })
          .remove()
      } else {
        moneyOutBars.exit().remove()
      }
    }

    // Update hover rectangles
    if (enableHover) {
      const hoverGroup = chart.select<SVGGElement>('.hover-rects-group')

      const hoverRects = hoverGroup
        .selectAll<SVGRectElement, CashFlowData>('.hover-rect')
        .data(data, d => d.month)

      hoverRects
        .enter()
        .append('rect')
        .attr('class', 'hover-rect')
        .attr('x', d => xScale(d.month)!)
        .attr('y', d => (d.moneyIn > 0 ? yScale(d.moneyIn) : zeroY))
        .attr('width', barWidth)
        .attr('height', d => {
          const topY = d.moneyIn > 0 ? yScale(d.moneyIn) : zeroY
          const bottomY = d.moneyOut < 0 ? yScale(d.moneyOut) : zeroY
          return Math.max(0, bottomY - topY)
        })
        .style('fill', 'transparent')
        .style('cursor', 'pointer')
        .on('mouseenter', function (event: MouseEvent, d) {
          const rect = (
            event.currentTarget as SVGRectElement
          ).getBoundingClientRect()
          const containerRect = containerRef.current?.getBoundingClientRect()
          if (containerRect) {
            const topY = d.moneyIn > 0 ? yScale(d.moneyIn) : zeroY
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

      hoverRects
        .attr('x', d => xScale(d.month)!)
        .attr('y', d => (d.moneyIn > 0 ? yScale(d.moneyIn) : zeroY))
        .attr('width', barWidth)
        .attr('height', d => {
          const topY = d.moneyIn > 0 ? yScale(d.moneyIn) : zeroY
          const bottomY = d.moneyOut < 0 ? yScale(d.moneyOut) : zeroY
          return Math.max(0, bottomY - topY)
        })

      hoverRects.exit().remove()
    }

    // Handle gradient bars (will be handled separately in next effect)
    // Update gradient bar containers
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

      data.forEach((d, i) => {
        if (d.moneyOut < 0) {
          const x = xScale(d.month)!
          const barHeight = Math.abs(yScale(d.moneyOut) - zeroY)
          const topPosition = margin.top + zeroY
          const radius = Math.min(6, barHeight / 2)
          const duration = shouldAnimate
            ? calculateDuration(barHeight, chartHeight)
            : 0
          const delay = shouldAnimate ? DATA_LOAD_DELAY + i * STAGGER_DELAY : 0

          const cardContainer = gradientContainer
            .append('div')
            .attr('data-month', d.month)
            .attr('class', 'gradient-bar-money-out')
            .style('position', 'absolute')
            .style('left', `${margin.left + x}px`)
            .style('top', `${topPosition}px`)
            .style('width', `${barWidth}px`)
            .style('height', shouldAnimate ? '0px' : `${barHeight}px`)
            .style('overflow', 'hidden')
            .style('border-radius', `0 0 ${radius}px ${radius}px`)
            .style(
              'transition',
              shouldAnimate
                ? `height ${duration}ms cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms, opacity 0.2s ease`
                : 'opacity 0.2s ease',
            )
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

            // Trigger animation after render
            if (shouldAnimate) {
              requestAnimationFrame(() => {
                d3.select(cardContainer).style('height', `${barHeight}px`)
              })
            }
          }
        }
      })
    }

    if (gradientSettingsMoneyIn && gradientInElement) {
      const gradientContainer = d3.select(gradientInElement)

      data.forEach((d, i) => {
        if (d.moneyIn > 0) {
          const x = xScale(d.month)!
          const barHeight = Math.abs(yScale(d.moneyIn) - zeroY)
          const targetTopPosition = margin.top + yScale(d.moneyIn)
          const radius = Math.min(6, barHeight / 2)
          const duration = shouldAnimate
            ? calculateDuration(barHeight, chartHeight)
            : 0
          const delay = shouldAnimate ? DATA_LOAD_DELAY + i * STAGGER_DELAY : 0

          const cardContainer = gradientContainer
            .append('div')
            .attr('data-month', d.month)
            .attr('class', 'gradient-bar-money-in')
            .style('position', 'absolute')
            .style('left', `${margin.left + x}px`)
            .style(
              'top',
              shouldAnimate ? `${margin.top + zeroY}px` : `${targetTopPosition}px`,
            )
            .style('width', `${barWidth}px`)
            .style('height', shouldAnimate ? '0px' : `${barHeight}px`)
            .style('overflow', 'hidden')
            .style('border-radius', `${radius}px ${radius}px 0 0`)
            .style(
              'transition',
              shouldAnimate
                ? `height ${duration}ms cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms, top ${duration}ms cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms, opacity 0.2s ease`
                : 'opacity 0.2s ease',
            )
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

            // Trigger animation after render
            if (shouldAnimate) {
              requestAnimationFrame(() => {
                d3.select(cardContainer)
                  .style('height', `${barHeight}px`)
                  .style('top', `${targetTopPosition}px`)
              })
            }
          }
        }
      })
    }

    // Update refs for next render
    isInitialRenderRef.current = false
    previousDataRef.current = [...data]

    return () => {
      gradientRootsRef.current.forEach(root => {
        try {
          root.unmount()
        } catch {
          // Ignore unmount errors
        }
      })
      gradientRootsRef.current = []
    }
  }, [
    data,
    dimensions,
    margin,
    gradientSettingsMoneyOut,
    gradientSettingsMoneyIn,
    enableHover,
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

    const cashflowLineEnabled = showCashflowLine ?? chartOptions.showCashflowLine
    if (!cashflowLineEnabled) return clearDeltaLine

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

    // Create area generator for the fill
    const areaGenerator = d3
      .area<{month: string; delta: number}>()
      .x(d => (xScale(d.month) || 0) + xScale.bandwidth() / 2)
      .y0(zeroY)
      .y1(d => yScale(d.delta))
      .curve(d3.curveLinear)

    // Gradient for positive area (blue) - fill below line, fades toward zero
    const positiveAreaGradient = defs
      .append('linearGradient')
      .attr('id', 'positive-area-gradient')
      .attr('gradientUnits', 'userSpaceOnUse')
      .attr('x1', 0)
      .attr('y1', topY)
      .attr('x2', 0)
      .attr('y2', zeroY)

    positiveAreaGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#4F46E5')
      .attr('stop-opacity', 0.5)

    positiveAreaGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#4F46E5')
      .attr('stop-opacity', 0)

    // Gradient for negative area (red) - fill above line, fades toward zero
    const negativeAreaGradient = defs
      .append('linearGradient')
      .attr('id', 'negative-area-gradient')
      .attr('gradientUnits', 'userSpaceOnUse')
      .attr('x1', 0)
      .attr('y1', zeroY)
      .attr('x2', 0)
      .attr('y2', bottomY)

    negativeAreaGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#BE3A5C')
      .attr('stop-opacity', 0)

    negativeAreaGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#BE3A5C')
      .attr('stop-opacity', 0.5)

    // Clip path for positive region (above zero line)
    defs
      .append('clipPath')
      .attr('id', 'clip-positive')
      .append('rect')
      .attr('x', 0)
      .attr('y', 0)
      .attr('width', chartWidth)
      .attr('height', zeroY)

    // Clip path for negative region (below zero line)
    defs
      .append('clipPath')
      .attr('id', 'clip-negative')
      .append('rect')
      .attr('x', 0)
      .attr('y', zeroY)
      .attr('width', chartWidth)
      .attr('height', chartHeight - zeroY)

    // Render positive area fill (clipped to above zero)
    chart
      .append('path')
      .datum(deltaData)
      .attr('class', 'delta-area-positive')
      .attr('fill', 'url(#positive-area-gradient)')
      .attr('clip-path', 'url(#clip-positive)')
      .attr('d', areaGenerator)

    // Render negative area fill (clipped to below zero)
    chart
      .append('path')
      .datum(deltaData)
      .attr('class', 'delta-area-negative')
      .attr('fill', 'url(#negative-area-gradient)')
      .attr('clip-path', 'url(#clip-negative)')
      .attr('d', areaGenerator)

    // Create clipPath for noise overlay using the full area shape
    defs
      .append('clipPath')
      .attr('id', 'clip-area-fill')
      .append('path')
      .datum(deltaData)
      .attr('d', areaGenerator)

    // Add grain noise overlay on the fill areas
    chart
      .append('foreignObject')
      .attr('class', 'delta-area-noise')
      .attr('x', 0)
      .attr('y', 0)
      .attr('width', chartWidth)
      .attr('height', chartHeight)
      .attr('clip-path', 'url(#clip-area-fill)')
      .append('xhtml:div')
      .attr('class', 'animate-grain')
      .style('width', '100%')
      .style('height', '100%')
      .style('background-image', `url("${noiseTexture}")`)
      .style('background-repeat', 'repeat')
      .style('background-size', '200px')
      .style('mix-blend-mode', 'overlay')
      .style('opacity', '0.2')
      .style('pointer-events', 'none')

    // Render the line on top of the fills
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
  }, [data, dimensions, chartOptions.showCashflowLine, showCashflowLine])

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
    <div
      style={{
        backgroundColor: 'white',
        paddingTop: '24px',
        height: '100%',
        overflow: 'hidden',
      }}
      ref={containerRef}
    >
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
                      color: month.isSelected
                        ? 'white'
                        : 'var(--ds-neutral-base-400)',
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
      {showLegend && (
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
                style={{fontWeight: 500, color: 'var(--ds-text-default)'}}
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
                style={{fontWeight: 500, color: 'var(--ds-text-default)'}}
              >
                Money Out
              </span>
            </div>
            {(showCashflowLine ?? chartOptions.showCashflowLine) && (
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
                  style={{fontWeight: 500, color: 'var(--ds-text-default)'}}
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
      )}

      {/* Chart */}
      <div
        ref={chartWrapperRef}
        className="w-full relative"
        style={{overflow: 'hidden'}}
      >
        <style>{`
          .bars-hidden .bar-money-in,
          .bars-hidden .bar-money-out {
            display: none !important;
          }
        `}</style>
        <svg
          ref={svgRef}
          className={`w-full h-auto ${!(showBars ?? chartOptions.showBars) ? 'bars-hidden' : ''}`}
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
            display: (showBars ?? chartOptions.showBars) ? 'block' : 'none',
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
            display: (showBars ?? chartOptions.showBars) ? 'block' : 'none',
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
        {tooltip && enableHover && (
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
                  <span style={{color: 'var(--ds-neutral-base-400)'}}>
                    Money In:
                  </span>
                  <span
                    style={{fontWeight: 500, color: 'var(--ds-green-magic-400)'}}
                  >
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
                  <span style={{color: 'var(--ds-neutral-base-400)'}}>
                    Money Out:
                  </span>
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
