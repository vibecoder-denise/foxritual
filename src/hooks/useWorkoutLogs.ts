import { useState, useCallback } from 'react'
import { getWorkoutLogs, addWorkoutLog, type WorkoutLog } from '../lib/storage'

export function useWorkoutLogs() {
  const [logs, setLogs] = useState<WorkoutLog[]>(getWorkoutLogs)

  const addLog = useCallback((log: WorkoutLog) => {
    addWorkoutLog(log)
    setLogs(getWorkoutLogs())
  }, [])

  return { logs, addLog }
}
