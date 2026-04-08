import {Icon} from '@/components/ui/icon'
import {useOnboarding} from '@/context/OnboardingContext'
import DSBadge from '@/design-system/DSBadge/DSBadge'
import DSButton from '@/design-system/DSButton/DSButton'
import DSHStack from '@/design-system/DSHStack/DSHStack'
import DSModalDialog from '@/design-system/DSModal/DSModalDialog/DSModalDialog'
import DSStack from '@/design-system/DSStack/DSStack'
import DSTabBar from '@/design-system/DSTabBar/DSTabBar'
import DSText from '@/design-system/DSText/DSText'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import type {IconDefinition} from '@fortawesome/fontawesome-svg-core'
import {
  faArrowRight,
  faChartPie,
  faCheckCircle,
  faCircleCheck,
  faCreditCard,
  faEyeSlash,
  faFileInvoiceDollar,
  faLandmark,
  faLock,
  faMoneyBillTransfer,
  faPartyHorn,
  faShieldCheck,
  faUserGroup,
  faUsers,
} from '@fortawesome/pro-regular-svg-icons'
import {
  faCheck,
  faChevronDown,
  faLock as faLockSolid,
} from '@fortawesome/pro-solid-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import Hls from 'hls.js'
import {useCallback, useEffect, useRef, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import styles from './Onboarding.module.css'

const VIDEO_URL = 'https://stream.mux.com/UeEyhOOq00tV8j3D01fbhz8k9XXi93yPKx.m3u8'

type TaskStatus = 'pending' | 'completed' | 'dismissed'

type TaskGroup = 'start-here' | 'secure-and-scale' | 'grow'

interface OnboardingTask {
  id: string
  title: string
  description: string
  category: string
  categoryType: 'highlight' | 'success' | 'warning' | 'neutral' | 'pearl'
  icon: IconDefinition
  defaultStatus: TaskStatus
  locked?: boolean
  deepLink: string
  actionLabel: string
  whyItMatters: string[]
  highlights: string[]
  tip: string
  timeEstimate: string
  socialProofStat: string
  socialProofLabel: string
  group: TaskGroup
}

const TASK_GROUPS: {
  id: TaskGroup
  title: string
  subtitle: string
}[] = [
  {
    id: 'start-here',
    title: 'Start here',
    subtitle: 'The essentials to get up and running',
  },
  {
    id: 'secure-and-scale',
    title: 'Secure & scale',
    subtitle: 'Protect your account and empower your team',
  },
  {
    id: 'grow',
    title: 'Grow your business',
    subtitle: 'Revenue tools and yield on your cash',
  },
]

const ONBOARDING_TASKS: OnboardingTask[] = [
  {
    id: 'fund-account',
    title: 'Fund your account',
    description:
      'Deposit funds into your Mercury account to start using it for payments and operations.',
    category: 'Account',
    categoryType: 'success',
    icon: faLandmark,
    defaultStatus: 'completed',
    locked: true,
    deepLink: '/accounts',
    actionLabel: 'View account',
    whyItMatters: [
      'Makes Mercury your primary banking platform',
      'Unlocks card issuance, payments, and Treasury yield',
      'Funds arrive in 1–2 days via ACH or same day via wire',
    ],
    highlights: [
      'Transfer funds from an existing bank via ACH or wire',
      'Deposits typically arrive within 1–2 business days for ACH',
      'Wire transfers are available same day for immediate access',
    ],
    tip: 'Start with a wire transfer if you need funds available immediately.',
    timeEstimate: '~2 min',
    socialProofStat: '200,000+',
    socialProofLabel: 'organizations have already funded their account',
    group: 'start-here',
  },
  {
    id: 'org-approved',
    title: 'Get approved',
    description: 'Your organization has been reviewed and approved to use Mercury.',
    category: 'Account',
    categoryType: 'success',
    icon: faShieldCheck,
    defaultStatus: 'completed',
    locked: true,
    deepLink: '/settings',
    actionLabel: 'View settings',
    whyItMatters: [
      'Ensures compliance and security for your organization',
      'Unlocks full access to payments, cards, and Treasury',
      'Lets you add team members and start transacting immediately',
    ],
    highlights: [
      'Your organization identity and structure have been verified',
      'Full access to all Mercury banking features is now enabled',
      'You can add team members and start transacting immediately',
    ],
    tip: 'Now that you are approved, invite your team and start setting up payments.',
    timeEstimate: 'Automatic',
    socialProofStat: '200,000+',
    socialProofLabel: 'organizations have already been approved',
    group: 'start-here',
  },
  {
    id: 'setup-2fa',
    title: 'Set up two-factor authentication',
    description: 'Add an extra layer of security to your account with 2FA.',
    category: 'Security',
    categoryType: 'warning',
    icon: faLock,
    defaultStatus: 'completed',
    locked: true,
    deepLink: '/settings/security',
    actionLabel: 'View security',
    whyItMatters: [
      'Prevents unauthorized access even if your password is compromised',
      'Required for sensitive actions like payments and team management',
      'One of the most effective account security measures available',
    ],
    highlights: [
      'Protects your account with a second verification step at login',
      'Supports authenticator apps like Google Authenticator and Authy',
      'Required for sensitive actions like sending payments and managing team access',
    ],
    tip: 'Use an authenticator app rather than SMS for the strongest security.',
    timeEstimate: '~1 min',
    socialProofStat: '180,000+',
    socialProofLabel: 'organizations have already set up 2FA',
    group: 'start-here',
  },
  {
    id: 'invite-team',
    title: 'Invite your team',
    description:
      'Add team members with role-based permissions so the right people have the right access.',
    category: 'Team',
    categoryType: 'pearl',
    icon: faUserGroup,
    defaultStatus: 'pending',
    deepLink: '/settings/users',
    actionLabel: 'Invite teammates',
    whyItMatters: [
      'Eliminates the security risk of sharing login credentials',
      'Each person gets role-based access with the right permissions',
      'Every action is attributed to a specific person for a clear audit trail',
    ],
    highlights: [
      'Assign roles like Admin, Accountant, or View Only to control who can do what',
      'Team members can submit payments for approval without needing full access',
      'Every action is attributed to a specific person for a clear audit trail',
    ],
    tip: 'Start by inviting your co-founder or finance lead as an Admin so they can help with setup.',
    timeEstimate: '~2 min per person',
    socialProofStat: '64,000+',
    socialProofLabel: 'organizations have already invited their team',
    group: 'start-here',
  },
  {
    id: 'debit-card',
    title: 'Issue your first debit card',
    description:
      'Create a virtual card instantly or order a physical Mercury debit card for your team.',
    category: 'Cards',
    categoryType: 'neutral',
    icon: faCreditCard,
    defaultStatus: 'pending',
    deepLink: '/cards',
    actionLabel: 'Issue a card',
    whyItMatters: [
      'Gives your team a direct way to spend with real-time controls',
      'Replaces shared corporate cards and manual reimbursements',
      'Each card has individual limits you can adjust or freeze instantly',
    ],
    highlights: [
      'Virtual cards are created instantly — use them for online subscriptions and SaaS tools right away',
      'Set per-card spend limits and lock or freeze any card in one click',
      'Every transaction shows up in real-time with merchant details, so you always know where money is going',
    ],
    tip: 'Create a virtual card first to test it with a subscription — physical cards arrive in 5–7 business days.',
    timeEstimate: '~1 min for virtual',
    socialProofStat: '40,000+',
    socialProofLabel: 'organizations have already issued a debit card',
    group: 'start-here',
  },
  {
    id: 'first-payment',
    title: 'Make your first payment',
    description:
      'Send a domestic ACH or wire to a vendor, contractor, or partner directly from Mercury.',
    category: 'Payments',
    categoryType: 'success',
    icon: faMoneyBillTransfer,
    defaultStatus: 'pending',
    deepLink: '/payments',
    actionLabel: 'Send a payment',
    whyItMatters: [
      'Establishes Mercury as your primary payment rail',
      'Unlocks saved recipients, recurring schedules, and batch payments',
      'Domestic ACH transfers are free on every Mercury plan',
    ],
    highlights: [
      'Domestic ACH transfers are always free — no per-transaction fees',
      'Save recipients so future payments take seconds instead of minutes',
      'Schedule one-time or recurring payments to automate vendor and contractor payroll',
    ],
    tip: 'Try sending a small test payment to yourself at another bank to see how the flow works end-to-end.',
    timeEstimate: '~2 min',
    socialProofStat: '100,000+',
    socialProofLabel: 'organizations have already sent a payment',
    group: 'start-here',
  },
  {
    id: 'payment-approvals',
    title: 'Configure payment approvals',
    description:
      'Require a second set of eyes on outgoing payments above an amount you choose.',
    category: 'Security',
    categoryType: 'warning',
    icon: faLock,
    defaultStatus: 'pending',
    deepLink: '/settings/approvals',
    actionLabel: 'Set up approvals',
    whyItMatters: [
      'Reduces the risk of fraud and catches errors before money leaves',
      'Gives leadership visibility into significant outflows',
      'Approvers get notified instantly and can approve from email or the app',
    ],
    highlights: [
      'Choose a dollar threshold — any payment above it requires approval before sending',
      'Designate specific team members as approvers for different payment types',
      'Approvers get notified instantly and can approve from email or the Mercury app',
    ],
    tip: 'A common starting point is requiring approval for payments over $5,000. You can always adjust the threshold later.',
    timeEstimate: '~3 min',
    socialProofStat: '53,000+',
    socialProofLabel: 'organizations have already configured approvals',
    group: 'secure-and-scale',
  },
  {
    id: 'team-spend',
    title: 'Set up team spend',
    description:
      'Issue cards to your team with individual budgets so everyone can spend without the back-and-forth.',
    category: 'Cards',
    categoryType: 'neutral',
    icon: faUsers,
    defaultStatus: 'pending',
    deepLink: '/cards/teams',
    actionLabel: 'Create team cards',
    whyItMatters: [
      'Eliminates the back-and-forth of shared cards and reimbursements',
      'Each person gets their own card with a budget you control',
      'Full visibility into all team spending in one dashboard',
    ],
    highlights: [
      'Issue virtual or physical cards to any team member with per-card spending limits',
      'Set monthly or one-time budgets that auto-enforce — no manual tracking required',
      'Review all team spending in one dashboard with real-time merchant-level detail',
    ],
    tip: 'Start by issuing virtual cards to 2–3 team members who spend frequently. You can always expand later and adjust limits as you go.',
    timeEstimate: '~5 min',
    socialProofStat: '35,000+',
    socialProofLabel: 'organizations have already set up team spend',
    group: 'secure-and-scale',
  },
  {
    id: 'invoicing',
    title: 'Set up invoicing',
    description:
      'Bill customers with branded invoices and collect payments by card, ACH, or wire — all from Mercury.',
    category: 'Revenue',
    categoryType: 'highlight',
    icon: faFileInvoiceDollar,
    defaultStatus: 'pending',
    deepLink: '/workflows/invoicing/get-started',
    actionLabel: 'Explore invoicing',
    whyItMatters: [
      'Closes the loop between billing and banking in one place',
      'Payments auto-reconcile against invoices — no manual matching',
      'Customers can pay by card, ACH, wire, Apple Pay, or Google Pay',
    ],
    highlights: [
      'Customize invoices with your logo, colors, and payment terms',
      'Customers can pay by credit card, ACH, wire, Apple Pay, or Google Pay',
      'See who viewed your invoice, who paid, and who is overdue — all in one dashboard',
    ],
    tip: 'Start with a one-time invoice to a real customer. You can set up recurring invoices and payment links once you see how it works.',
    timeEstimate: '~10 min to customize',
    socialProofStat: '12,000+',
    socialProofLabel: 'organizations have already set up invoicing',
    group: 'grow',
  },
  {
    id: 'treasury',
    title: 'Explore Treasury',
    description:
      'Earn yield on your idle cash without locking it up — funds stay fully accessible for operations.',
    category: 'Growth',
    categoryType: 'pearl',
    icon: faChartPie,
    defaultStatus: 'pending',
    deepLink: '/accounts',
    actionLabel: 'Open Treasury',
    whyItMatters: [
      'Puts idle cash to work earning yield automatically',
      'No lock-up period — withdraw anytime for operations',
      'Returns are swept back into your operating account',
    ],
    highlights: [
      'Earn yield on your full balance with no minimum and no lock-up period',
      'Funds are invested across a diversified portfolio of US Treasuries and money market funds',
      'Withdraw anytime — your cash is always available for payroll, vendors, and operations',
    ],
    tip: 'You do not need to move all your funds into Treasury. Start with the portion you do not expect to spend in the next 30 days.',
    timeEstimate: '~3 min',
    socialProofStat: '28,000+',
    socialProofLabel: 'organizations have already activated Treasury',
    group: 'grow',
  },
]

function HlsVideo({src}: {src: string}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) {
      return
    }

    if (Hls.isSupported()) {
      const hls = new Hls({startLevel: 2})
      hls.loadSource(src)
      hls.attachMedia(video)
      return () => {
        hls.destroy()
      }
    }

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src
    }

    return undefined
  }, [src])

  return (
    <div className={styles.videoContainer}>
      <video
        ref={videoRef}
        className={styles.videoElement}
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  )
}

const RING_SIZE = 36
const RING_STROKE = 3.5

function ProgressRing({percent}: {percent: number}) {
  const radius = (RING_SIZE - RING_STROKE) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percent / 100) * circumference

  return (
    <svg width={RING_SIZE} height={RING_SIZE} className={styles.progressRing}>
      <circle
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={radius}
        fill="none"
        stroke="var(--ds-background-secondary)"
        strokeWidth={RING_STROKE}
      />
      <circle
        cx={RING_SIZE / 2}
        cy={RING_SIZE / 2}
        r={radius}
        fill="none"
        stroke="var(--ds-background-primary)"
        strokeWidth={RING_STROKE}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
        style={{transition: 'stroke-dashoffset 400ms ease'}}
      />
    </svg>
  )
}

export function Onboarding() {
  const navigate = useNavigate()
  const {
    statuses,
    completedCount,
    totalCount,
    isLocked,
    completeTask: ctxComplete,
    dismissTask: ctxDismiss,
    undoTask,
  } = useOnboarding()

  const [expandedTask, setExpandedTask] = useState<string | null>(null)
  const [showHideConfirm, setShowHideConfirm] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)
  const prevCountRef = useRef(completedCount)

  useEffect(() => {
    if (completedCount > prevCountRef.current) {
      prevCountRef.current = completedCount
      setToastVisible(true)
      const timer = setTimeout(() => setToastVisible(false), 2500)
      return () => clearTimeout(timer)
    }
    prevCountRef.current = completedCount
    return undefined
  }, [completedCount])

  const getStatus = (taskId: string): TaskStatus => statuses[taskId] ?? 'pending'

  const activeCount = Object.values(statuses).filter(s => s !== 'dismissed').length
  const progressPercent = (completedCount / totalCount) * 100
  const allDone = completedCount === activeCount && activeCount > 0

  const maturityLabel =
    progressPercent >= 100
      ? 'Advanced'
      : progressPercent >= 57
        ? 'Intermediate'
        : progressPercent >= 29
          ? 'Getting started'
          : 'Beginner'

  const preserveScroll = useCallback((action: () => void) => {
    const scrollY = window.scrollY
    action()
    setExpandedTask(null)
    requestAnimationFrame(() => {
      window.scrollTo(0, scrollY)
    })
  }, [])

  const completeTask = useCallback(
    (taskId: string) => {
      preserveScroll(() => ctxComplete(taskId))
    },
    [ctxComplete, preserveScroll],
  )

  const dismissTask = useCallback(
    (taskId: string) => {
      preserveScroll(() => ctxDismiss(taskId))
    },
    [ctxDismiss, preserveScroll],
  )

  const toggleExpand = useCallback((taskId: string) => {
    setExpandedTask(prev => (prev === taskId ? null : taskId))
  }, [])

  const activeGroupId = TASK_GROUPS.find(group => {
    const groupTasks = ONBOARDING_TASKS.filter(t => t.group === group.id)
    return groupTasks.some(t => getStatus(t.id) === 'pending')
  })?.id

  const completedTasks = ONBOARDING_TASKS.filter(
    t => getStatus(t.id) === 'completed',
  )

  return (
    <div className={styles.page}>
      {/* Top header */}
      <div className={styles.topHeader}>
        <DSHStack justifyContent="space-between">
          <DSText tag="h1" size="title-main">
            Get Started
          </DSText>
          <button
            type="button"
            className={styles.hidePageBtn}
            onClick={() => setShowHideConfirm(true)}
          >
            <Icon
              icon={faEyeSlash}
              size="small"
              style={{color: 'var(--ds-icon-secondary)'}}
            />
            <DSText size="label" color="text-secondary">
              Hide page
            </DSText>
          </button>
        </DSHStack>

        <DSText size="body-secondary" color="text-secondary">
          We&apos;ve curated the most helpful steps to get your team up and running
          on Mercury. Available for 30 days after funding.
        </DSText>

        <div className={styles.progressRow}>
          <DSHStack gap="space-75">
            <ProgressRing percent={progressPercent} />
            <DSText size="body-default-demi">
              {completedCount}/{totalCount} complete
            </DSText>
          </DSHStack>

          <span className={styles.progressDot} />

          <DSHStack gap="space-75" style={{flex: 1}}>
            <DSTooltip
              tooltipText="Complete tasks to level up your Mercury account. Each level unlocks more of Mercury's potential."
              tooltipPlacement="top"
              maxWidth="240px"
            >
              <DSHStack gap="space-25" className={styles.levelLabel}>
                <DSText size="label" color="text-secondary">
                  Level:
                </DSText>
                <DSText size="label-demi" color="text-link">
                  {maturityLabel}
                </DSText>
              </DSHStack>
            </DSTooltip>
            <div className={styles.levelTrack}>
              <div
                className={styles.levelFill}
                style={{width: `${progressPercent}%`}}
              />
              <div className={styles.levelMarkers}>
                <DSText size="micro" color="text-tertiary">
                  Beginner
                </DSText>
                <DSText size="micro" color="text-tertiary">
                  Intermediate
                </DSText>
                <DSText size="micro" color="text-tertiary">
                  Advanced
                </DSText>
              </div>
            </div>
          </DSHStack>
        </div>

        {allDone && (
          <div className={styles.celebrationBanner}>
            <div className={styles.celebrationIcon}>
              <Icon icon={faPartyHorn} style={{color: 'var(--ds-green-base-600)'}} />
            </div>
            <DSStack gap="space-25" style={{flex: 1}}>
              <DSText size="body-default-demi">You&apos;re all set!</DSText>
              <DSText size="body-secondary" color="text-secondary">
                Mercury is fully configured for your team.
              </DSText>
            </DSStack>
          </div>
        )}

        {showHideConfirm && (
          <DSModalDialog
            title="Hide Get Started?"
            onRequestClose={() => setShowHideConfirm(false)}
            controlsProps={{
              confirmText: 'Hide page',
              cancelText: 'Cancel',
              destructive: true,
              onConfirm: async () => {
                setShowHideConfirm(false)
              },
            }}
          >
            <DSText size="body-default" color="text-secondary">
              We&apos;ll remove this page from your navigation. You can always
              re-enable it from Settings if you change your mind.
            </DSText>
          </DSModalDialog>
        )}
      </div>

      {/* Task list */}
      <div className={styles.taskListColumn}>
        <DSStack gap="space-200">
          {TASK_GROUPS.map((group, groupIdx) => (
            <TaskGroupSection
              key={group.id}
              group={group}
              groupIdx={groupIdx}
              isActive={group.id === activeGroupId}
              getStatus={getStatus}
              isLocked={isLocked}
              expandedTask={expandedTask}
              toggleExpand={toggleExpand}
              completeTask={completeTask}
              dismissTask={dismissTask}
              navigate={navigate}
            />
          ))}

          {completedTasks.length > 0 && (
            <DSStack gap="space-75">
              <div className={styles.sectionLabel}>
                <DSText size="label-demi" color="text-secondary">
                  COMPLETED ({completedTasks.length})
                </DSText>
              </div>
              <DSStack gap="space-50">
                {completedTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    status="completed"
                    locked={isLocked(task.id)}
                    expanded={expandedTask === task.id}
                    dimmed={expandedTask !== null && expandedTask !== task.id}
                    onToggle={() => toggleExpand(task.id)}
                    onUndo={() => undoTask(task.id)}
                    onNavigate={() => navigate(task.deepLink)}
                  />
                ))}
              </DSStack>
            </DSStack>
          )}
        </DSStack>
      </div>

      {toastVisible && (
        <div className={styles.toast}>
          <span className={styles.toastCheck}>
            <FontAwesomeIcon icon={faCheck} />
          </span>
          <DSText size="label-demi" style={{color: 'var(--ds-text-on-emphasis)'}}>
            {completedCount}/{totalCount} tasks complete
          </DSText>
        </div>
      )}
    </div>
  )
}

interface TaskGroupSectionProps {
  group: (typeof TASK_GROUPS)[number]
  groupIdx: number
  isActive: boolean
  getStatus: (taskId: string) => TaskStatus
  isLocked: (id: string) => boolean
  expandedTask: string | null
  toggleExpand: (taskId: string) => void
  completeTask: (taskId: string) => void
  dismissTask: (taskId: string) => void
  navigate: (path: string) => void
}

function TaskGroupSection({
  group,
  groupIdx,
  isActive,
  getStatus,
  isLocked,
  expandedTask,
  toggleExpand,
  completeTask,
  dismissTask,
  navigate,
}: TaskGroupSectionProps) {
  const groupRef = useRef<HTMLDivElement>(null)

  const groupTasks = ONBOARDING_TASKS.filter(
    t => t.group === group.id && getStatus(t.id) !== 'completed',
  )

  if (groupTasks.length === 0) {
    return null
  }

  return (
    <div
      ref={groupRef}
      className={classnames(
        styles.groupSection,
        isActive && styles.groupSectionActive,
      )}
    >
      <DSStack gap="space-100">
        <div className={styles.groupHeader}>
          <div
            className={classnames(
              styles.groupStep,
              isActive && styles.groupStepActive,
            )}
          >
            <DSText
              size="label-demi"
              color={isActive ? undefined : 'text-link'}
              style={isActive ? {color: 'var(--ds-background-default)'} : undefined}
            >
              {groupIdx + 1}
            </DSText>
          </div>
          <DSStack gap="space-25" style={{flex: 1}}>
            <DSHStack gap="space-50" justifyContent="space-between">
              <DSText size="title-minor">{group.title}</DSText>
              <DSText size="label" color="text-tertiary">
                {groupTasks.length} {groupTasks.length === 1 ? 'task' : 'tasks'}
              </DSText>
            </DSHStack>
            <DSText size="body-secondary" color="text-secondary">
              {group.subtitle}
            </DSText>
          </DSStack>
        </div>
        <DSStack gap="space-50">
          {groupTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              status={getStatus(task.id)}
              locked={isLocked(task.id)}
              expanded={expandedTask === task.id}
              dimmed={expandedTask !== null && expandedTask !== task.id}
              groupRef={groupRef}
              onToggle={() => toggleExpand(task.id)}
              onComplete={() => completeTask(task.id)}
              onDismiss={() => dismissTask(task.id)}
              onNavigate={() => navigate(task.deepLink)}
            />
          ))}
        </DSStack>
      </DSStack>
    </div>
  )
}

type DetailTab = 'overview' | 'why' | 'faq'

const DETAIL_TAB_LABELS: Record<DetailTab, React.ReactNode> = {
  overview: 'Overview',
  why: 'Why set this up',
  faq: 'FAQ',
}

interface TaskCardProps {
  task: OnboardingTask
  status: TaskStatus
  locked: boolean
  expanded: boolean
  dimmed: boolean
  groupRef?: React.RefObject<HTMLDivElement | null>
  onToggle: () => void
  onComplete?: () => void
  onDismiss?: () => void
  onUndo?: () => void
  onNavigate: () => void
}

function TaskCard({
  task,
  status,
  locked,
  expanded,
  dimmed,
  groupRef,
  onToggle,
  onComplete,
  onDismiss,
  onUndo,
  onNavigate,
}: TaskCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [detailTab, setDetailTab] = useState<DetailTab>('overview')
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const isCompleted = status === 'completed'
  const isDismissed = status === 'dismissed'

  useEffect(() => {
    if (expanded) {
      const scrollTarget = groupRef?.current ?? cardRef.current
      if (scrollTarget) {
        requestAnimationFrame(() => {
          scrollTarget.scrollIntoView({behavior: 'smooth', block: 'start'})
        })
      }
    }
  }, [expanded, groupRef])

  useEffect(() => {
    if (!expanded) {
      setDetailTab('overview')
      setOpenFaq(null)
    }
  }, [expanded])

  return (
    <div
      ref={cardRef}
      className={classnames(
        styles.taskCard,
        expanded && styles.taskCardExpanded,
        isCompleted && styles.taskCardCompleted,
        isDismissed && styles.taskCardDismissed,
        locked && styles.taskCardLocked,
        dimmed && styles.taskCardDimmed,
      )}
    >
      <button
        type="button"
        className={styles.taskHeader}
        onClick={locked ? undefined : onToggle}
      >
        <div className={styles.taskIcon}>
          {isCompleted ? (
            <Icon icon={faCheckCircle} style={{color: 'var(--ds-icon-success)'}} />
          ) : (
            <Icon
              icon={task.icon}
              style={{
                color: isDismissed
                  ? 'var(--ds-icon-secondary)'
                  : 'var(--ds-icon-primary)',
              }}
            />
          )}
        </div>

        <div className={styles.taskHeaderContent}>
          <DSHStack gap="space-50">
            <DSText
              size="body-default-demi"
              style={{
                textDecoration: isCompleted ? 'line-through' : 'none',
              }}
            >
              {task.title}
            </DSText>
            <DSBadge badgeType={task.categoryType} label={task.category} />
          </DSHStack>
          {!locked && (
            <DSText size="body-secondary" color="text-secondary">
              {task.description}
            </DSText>
          )}
        </div>

        {locked ? (
          <Icon
            icon={faLockSolid}
            size="small"
            style={{color: 'var(--ds-icon-secondary)'}}
          />
        ) : (
          <Icon
            icon={faChevronDown}
            size="small"
            className={classnames(
              styles.taskChevron,
              expanded && styles.taskChevronOpen,
            )}
          />
        )}
      </button>

      {expanded && !locked && (
        <div className={styles.taskDetail}>
          <div className={styles.detailLayout}>
            <div className={styles.detailVideo}>
              <HlsVideo src={VIDEO_URL} />
            </div>

            <DSStack gap="space-100" className={styles.detailContent}>
              <DSTabBar
                orderedHumanChoices={DETAIL_TAB_LABELS}
                selected={detailTab}
                onSelect={setDetailTab}
                classNames={{wrapper: styles.detailTabs}}
              />

              {detailTab === 'overview' && (
                <ul className={styles.highlightsList}>
                  {task.highlights.map(highlight => (
                    <li key={highlight} className={styles.highlightItem}>
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        style={{
                          fontSize: 11,
                          color: 'var(--ds-icon-success)',
                          marginTop: 3,
                          flexShrink: 0,
                        }}
                      />
                      <DSText size="label" color="text-secondary">
                        {highlight}
                      </DSText>
                    </li>
                  ))}
                </ul>
              )}

              {detailTab === 'why' && (
                <ul className={styles.whyList}>
                  {task.whyItMatters.map(point => (
                    <li key={point} className={styles.whyItem}>
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        style={{
                          fontSize: 11,
                          color: 'var(--ds-icon-primary)',
                          marginTop: 3,
                          flexShrink: 0,
                        }}
                      />
                      <DSText size="label" color="text-secondary">
                        {point}
                      </DSText>
                    </li>
                  ))}
                </ul>
              )}

              {detailTab === 'faq' && (
                <DSStack gap="space-25" className={styles.faqList}>
                  {[
                    {
                      question: 'Any tips for getting started?',
                      answer: task.tip,
                    },
                    {
                      question: 'How long does it take?',
                      answer: `${task.timeEstimate} — most teams complete this in one sitting.`,
                    },
                  ].map((faq, idx) => (
                    <div key={faq.question} className={styles.faqItem}>
                      <button
                        type="button"
                        className={styles.faqToggle}
                        onClick={() =>
                          setOpenFaq(prev => (prev === idx ? null : idx))
                        }
                      >
                        <DSText size="label-demi">{faq.question}</DSText>
                        <FontAwesomeIcon
                          icon={faChevronDown}
                          className={classnames(
                            styles.faqChevron,
                            openFaq === idx && styles.faqChevronOpen,
                          )}
                          style={{
                            fontSize: 10,
                            color: 'var(--ds-icon-secondary)',
                          }}
                        />
                      </button>
                      {openFaq === idx && (
                        <div className={styles.faqAnswer}>
                          <DSText size="label" color="text-secondary">
                            {faq.answer}
                          </DSText>
                        </div>
                      )}
                    </div>
                  ))}
                </DSStack>
              )}

              <DSHStack gap="space-50">
                {status === 'pending' && (
                  <>
                    <DSButton
                      variant={{
                        style: 'primary',
                        size: 'small',
                        icon: {icon: faArrowRight, side: 'right'},
                      }}
                      onClick={onNavigate}
                    >
                      {task.actionLabel}
                    </DSButton>
                    <DSButton
                      variant={{style: 'secondary', size: 'small'}}
                      onClick={onComplete}
                    >
                      Mark complete
                    </DSButton>
                    <button
                      type="button"
                      className={styles.skipLink}
                      onClick={onDismiss}
                    >
                      <DSText size="label" color="text-tertiary">
                        Skip
                      </DSText>
                    </button>
                  </>
                )}
                {(isCompleted || isDismissed) && (
                  <>
                    <DSButton
                      variant={{
                        style: 'secondary',
                        size: 'small',
                        icon: {icon: faArrowRight, side: 'right'},
                      }}
                      onClick={onNavigate}
                    >
                      {task.actionLabel}
                    </DSButton>
                    <DSButton
                      variant={{style: 'tertiary', size: 'small'}}
                      onClick={onUndo}
                    >
                      {isCompleted ? 'Undo' : 'Restore'}
                    </DSButton>
                  </>
                )}
              </DSHStack>

              <div className={styles.socialProof}>
                <FontAwesomeIcon
                  icon={faUserGroup}
                  style={{
                    fontSize: 12,
                    color: 'var(--ds-icon-primary)',
                  }}
                />
                <DSText size="label" color="text-secondary">
                  <DSText tag="span" size="label-demi">
                    {task.socialProofStat}
                  </DSText>{' '}
                  {task.socialProofLabel}
                </DSText>
              </div>
            </DSStack>
          </div>
        </div>
      )}
    </div>
  )
}
