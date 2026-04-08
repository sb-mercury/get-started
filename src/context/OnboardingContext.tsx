import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type TaskStatus = 'pending' | 'completed' | 'dismissed'

const TASK_IDS = [
  'fund-account',
  'org-approved',
  'setup-2fa',
  'invite-team',
  'debit-card',
  'team-spend',
  'payment-approvals',
  'first-payment',
  'invoicing',
  'treasury',
] as const

const LOCKED_TASKS = new Set(['fund-account', 'org-approved', 'setup-2fa'])

const DEFAULT_STATUSES: Record<string, TaskStatus> = {
  'fund-account': 'completed',
  'org-approved': 'completed',
  'setup-2fa': 'completed',
  'invite-team': 'pending',
  'debit-card': 'pending',
  'team-spend': 'pending',
  'payment-approvals': 'pending',
  'first-payment': 'pending',
  invoicing: 'pending',
  treasury: 'pending',
}

interface OnboardingContextType {
  statuses: Record<string, TaskStatus>
  completedCount: number
  totalCount: number
  isLocked: (id: string) => boolean
  completeTask: (id: string) => void
  dismissTask: (id: string) => void
  undoTask: (id: string) => void
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined)

export function OnboardingProvider({children}: {children: ReactNode}) {
  const [statuses, setStatuses] = useState<Record<string, TaskStatus>>(() => ({
    ...DEFAULT_STATUSES,
  }))

  const isLocked = useCallback((id: string) => LOCKED_TASKS.has(id), [])

  const completeTask = useCallback((id: string) => {
    if (LOCKED_TASKS.has(id)) {
      return
    }
    setStatuses(prev => ({...prev, [id]: 'completed'}))
  }, [])

  const dismissTask = useCallback((id: string) => {
    if (LOCKED_TASKS.has(id)) {
      return
    }
    setStatuses(prev => ({...prev, [id]: 'dismissed'}))
  }, [])

  const undoTask = useCallback((id: string) => {
    if (LOCKED_TASKS.has(id)) {
      return
    }
    setStatuses(prev => ({...prev, [id]: 'pending'}))
  }, [])

  const completedCount = useMemo(
    () => Object.values(statuses).filter(s => s === 'completed').length,
    [statuses],
  )

  const totalCount = TASK_IDS.length

  const value = useMemo(
    () => ({
      statuses,
      completedCount,
      totalCount,
      isLocked,
      completeTask,
      dismissTask,
      undoTask,
    }),
    [
      statuses,
      completedCount,
      totalCount,
      isLocked,
      completeTask,
      dismissTask,
      undoTask,
    ],
  )

  return (
    <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) {
    throw new Error('useOnboarding must be used within OnboardingProvider')
  }
  return ctx
}
