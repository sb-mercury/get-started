import tasksData from '@/data/tasks.json'
import type {Task} from '@/types'
import {useEffect, useMemo, useState} from 'react'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setTasks(tasksData.tasks as Task[])
      setIsLoading(false)
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  const incompleteCount = useMemo(
    () => tasks.filter(t => t.status === 'incomplete').length,
    [tasks],
  )

  return {tasks, incompleteCount, isLoading}
}
