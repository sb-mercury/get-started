import {Icon} from '@/components/ui/icon'
import DSCard from '@/design-system/DSCard/DSCard'
import {DSChip} from '@/design-system/DSChip/DSChip'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {
  faArrowUpFromBracket,
  faBarsFilter,
  faBell,
  faBookmark,
  faBuilding,
  faCalendar,
  faChartBar,
  faCircle,
  faCircleQuestion,
  faCircleUp,
  faClock,
  faCopy,
  faCreditCard,
  faDownload,
  faEnvelope,
  faFile,
  faFileText,
  faGear,
  faHome,
  faLayerGroup,
  faMessage,
  faPaperclip,
  faPaperPlane,
  faSliders,
  faSort,
  faSquare,
  faTag,
  faUser,
} from '@fortawesome/pro-regular-svg-icons'
import {
  faArrowDown,
  faArrowDownArrowUp,
  faArrowDownRight,
  faArrowDownToLine,
  faArrowLeft,
  faArrowLeftToLine,
  faArrowRight,
  faArrowRightArrowLeft,
  faArrowsLeftRight,
  faArrowTrendDown,
  faArrowTrendUp,
  faArrowUp,
  faArrowUpFromLine,
  faArrowUpRight,
  faBars,
  faBookOpen,
  faBuildingColumns,
  faCaretDown,
  faChartColumn,
  faChartLine,
  faCheck,
  faChevronDown,
  faChevronLeft,
  faChevronRight,
  faChevronUp,
  faCircleCheck,
  faCircleInfo,
  faDollarSign,
  faDownLeftAndUpRightToCenter,
  faEllipsis,
  faEllipsisVertical,
  faEquals,
  faEye,
  faEyeSlash,
  faFont,
  faGavel,
  faGlobe,
  faGreaterThanEqual,
  faGridDividers,
  faGrip,
  faInbox,
  faLessThanEqual,
  faLink,
  faList,
  faMagnifyingGlass,
  faMicrophone,
  faPalette,
  faPencil,
  faPlus,
  faRotateRight,
  faSnowflake,
  faSpinner,
  faThumbsDown,
  faThumbsUp,
  faUniversity,
  faUpRightAndDownLeftFromCenter,
  faUserCircle,
  faXmark,
} from '@fortawesome/pro-solid-svg-icons'
import {useMemo, useState} from 'react'

interface IconEntry {
  name: string
  icon: IconDefinition
  style: 'regular' | 'solid'
}

function entry(name: string, icon: IconDefinition): IconEntry {
  return {name, icon, style: icon.prefix === 'far' ? 'regular' : 'solid'}
}

const USED_ICONS: IconEntry[] = [
  // Regular (far)
  entry('faArrowUpFromBracket', faArrowUpFromBracket),
  entry('faBell', faBell),
  entry('faBookmark', faBookmark),
  entry('faBuilding', faBuilding),
  entry('faCalendar', faCalendar),
  entry('faChartBar', faChartBar),
  entry('faCircle', faCircle),
  entry('faCircleQuestion', faCircleQuestion),
  entry('faCircleUp', faCircleUp),
  entry('faClock', faClock),
  entry('faCreditCard', faCreditCard),
  entry('faEnvelope', faEnvelope),
  entry('faFile', faFile),
  entry('faFileText', faFileText),
  entry('faGear', faGear),
  entry('faHome', faHome),
  entry('faMessage', faMessage),
  entry('faPaperPlane', faPaperPlane),
  entry('faSquare', faSquare),
  entry('faTag', faTag),
  entry('faUser', faUser),
  // Solid (fas)
  entry('faArrowDown', faArrowDown),
  entry('faArrowDownArrowUp', faArrowDownArrowUp),
  entry('faArrowDownRight', faArrowDownRight),
  entry('faArrowDownToLine', faArrowDownToLine),
  entry('faArrowLeft', faArrowLeft),
  entry('faArrowLeftToLine', faArrowLeftToLine),
  entry('faArrowRight', faArrowRight),
  entry('faArrowRightArrowLeft', faArrowRightArrowLeft),
  entry('faArrowsLeftRight', faArrowsLeftRight),
  entry('faArrowTrendDown', faArrowTrendDown),
  entry('faArrowTrendUp', faArrowTrendUp),
  entry('faArrowUp', faArrowUp),
  entry('faArrowUpFromLine', faArrowUpFromLine),
  entry('faArrowUpRight', faArrowUpRight),
  entry('faBars', faBars),
  entry('faBarsFilter', faBarsFilter),
  entry('faBookOpen', faBookOpen),
  entry('faBuildingColumns', faBuildingColumns),
  entry('faCaretDown', faCaretDown),
  entry('faChartColumn', faChartColumn),
  entry('faChartLine', faChartLine),
  entry('faCheck', faCheck),
  entry('faChevronDown', faChevronDown),
  entry('faChevronLeft', faChevronLeft),
  entry('faChevronRight', faChevronRight),
  entry('faChevronUp', faChevronUp),
  entry('faCircleCheck', faCircleCheck),
  entry('faCircleInfo', faCircleInfo),
  entry('faCopy', faCopy),
  entry('faDollarSign', faDollarSign),
  entry('faDownLeftAndUpRightToCenter', faDownLeftAndUpRightToCenter),
  entry('faDownload', faDownload),
  entry('faEllipsis', faEllipsis),
  entry('faEllipsisVertical', faEllipsisVertical),
  entry('faEquals', faEquals),
  entry('faEye', faEye),
  entry('faEyeSlash', faEyeSlash),
  entry('faFont', faFont),
  entry('faGavel', faGavel),
  entry('faGlobe', faGlobe),
  entry('faGreaterThanEqual', faGreaterThanEqual),
  entry('faGridDividers', faGridDividers),
  entry('faGrip', faGrip),
  entry('faInbox', faInbox),
  entry('faLayerGroup', faLayerGroup),
  entry('faLessThanEqual', faLessThanEqual),
  entry('faLink', faLink),
  entry('faList', faList),
  entry('faMagnifyingGlass', faMagnifyingGlass),
  entry('faMicrophone', faMicrophone),
  entry('faPalette', faPalette),
  entry('faPaperclip', faPaperclip),
  entry('faPencil', faPencil),
  entry('faPlus', faPlus),
  entry('faRotateRight', faRotateRight),
  entry('faSliders', faSliders),
  entry('faSnowflake', faSnowflake),
  entry('faSort', faSort),
  entry('faSpinner', faSpinner),
  entry('faThumbsDown', faThumbsDown),
  entry('faThumbsUp', faThumbsUp),
  entry('faUniversity', faUniversity),
  entry('faUpRightAndDownLeftFromCenter', faUpRightAndDownLeftFromCenter),
  entry('faUserCircle', faUserCircle),
  entry('faXmark', faXmark),
].sort((a, b) => a.name.localeCompare(b.name))

type StyleFilter = 'all' | 'regular' | 'solid'

function IconCard({entry}: {entry: IconEntry}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(entry.name)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button onClick={handleCopy} className="ds-icon-gallery-card">
      <div className="ds-icon-gallery-preview">
        <Icon icon={entry.icon} />
      </div>
      <div
        className="ds-icon-gallery-label text-tiny"
        style={{color: 'var(--ds-text-secondary)', textTransform: 'none'}}
      >
        {copied ? 'Copied!' : entry.name}
      </div>
    </button>
  )
}

export function IconsGallery() {
  const [search, setSearch] = useState('')
  const [styleFilter, setStyleFilter] = useState<StyleFilter>('all')

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return USED_ICONS.filter(e => {
      if (styleFilter !== 'all' && e.style !== styleFilter) return false
      if (
        q &&
        !e.name.toLowerCase().includes(q) &&
        !e.icon.iconName.toLowerCase().includes(q)
      )
        return false
      return true
    })
  }, [search, styleFilter])

  const regularCount = USED_ICONS.filter(e => e.style === 'regular').length
  const solidCount = USED_ICONS.filter(e => e.style === 'solid').length

  return (
    <div className="ds-page-stack-loose">
      <div>
        <h1 className="text-title-hero mb-2">Icons</h1>
        <p className="text-body-lg" style={{color: 'var(--ds-text-secondary)'}}>
          {USED_ICONS.length} Font Awesome icons used across the app via the{' '}
          <code
            className="text-body-sm-demi"
            style={{
              backgroundColor: 'var(--ds-background-secondary)',
              padding: '2px 6px',
              borderRadius: 4,
            }}
          >
            {'<Icon />'}
          </code>{' '}
          component. Click any icon to copy its import name.
        </p>
      </div>

      {/* Stats */}
      <div className="flex gap-6">
        <div>
          <span className="text-title-main">{USED_ICONS.length}</span>
          <span
            className="text-label ml-2"
            style={{color: 'var(--ds-text-tertiary)'}}
          >
            In Use
          </span>
        </div>
        <div>
          <span className="text-title-main">{regularCount}</span>
          <span
            className="text-label ml-2"
            style={{color: 'var(--ds-text-tertiary)'}}
          >
            Regular
          </span>
        </div>
        <div>
          <span className="text-title-main">{solidCount}</span>
          <span
            className="text-label ml-2"
            style={{color: 'var(--ds-text-tertiary)'}}
          >
            Solid
          </span>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex items-center gap-4">
        <div className="ds-icon-gallery-search">
          <Icon
            icon={faMagnifyingGlass}
            size="small"
            style={{color: 'var(--ds-icon-tertiary)', flexShrink: 0}}
          />
          <input
            type="text"
            placeholder="Search icons..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="ds-icon-gallery-search-input text-body"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'regular', 'solid'] as StyleFilter[]).map(f => (
            <DSChip
              key={f}
              as="button"
              label={
                f === 'all'
                  ? 'All'
                  : f === 'regular'
                    ? 'Regular (far)'
                    : 'Solid (fas)'
              }
              active={styleFilter === f}
              onClick={() => setStyleFilter(f)}
            />
          ))}
        </div>
      </div>

      {/* Icon Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-body" style={{color: 'var(--ds-text-tertiary)'}}>
            No icons match "{search}"
          </p>
        </div>
      ) : (
        <div className="ds-icon-gallery-grid">
          {filtered.map(e => (
            <IconCard key={e.name} entry={e} />
          ))}
        </div>
      )}

      {/* Usage Guidelines */}
      <DSCard
        className="ds-card"
        style={{backgroundColor: 'var(--ds-background-secondary)'}}
        noHover
      >
        <div data-slot="card-header" className="ds-card-header">
          <div data-slot="card-title" className="ds-card-title text-title-secondary">
            Usage
          </div>
        </div>
        <div
          data-slot="card-content"
          className="ds-card-content space-y-4 text-body"
        >
          <div>
            <h3 className="text-label-demi mb-2">Import & Render</h3>
            <pre className="ds-icon-gallery-code text-body-sm">
              {`import { Icon } from '@/components/ui/icon';
import {faHome} from '@fortawesome/pro-regular-svg-icons'

<Icon icon={faHome} />           // Default (24×24)
<Icon icon={faHome} size="small" /> // Small (20×20)`}
            </pre>
          </div>
          <div>
            <h3 className="text-label-demi mb-2">Applying Color</h3>
            <pre className="ds-icon-gallery-code text-body-sm">
              {`<Icon icon={faCheck} style={{ color: 'var(--ds-icon-success)' }} />
<Icon icon={faXmark} style={{ color: 'var(--ds-icon-error)' }} />
<Icon icon={faPlus}  style={{ color: 'var(--ds-icon-primary)' }} />`}
            </pre>
          </div>
          <div>
            <h3 className="text-label-demi mb-2">Styles</h3>
            <p style={{color: 'var(--ds-text-secondary)'}}>
              <strong>Regular (far)</strong> is the default outline style. Use{' '}
              <strong>Solid (fas)</strong> only when the design specifically calls
              for filled icons.
            </p>
          </div>
        </div>
      </DSCard>
    </div>
  )
}
