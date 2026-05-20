import { useState, useCallback } from 'react'
import { getHabitLogs, setHabitLogs, getTodayKey } from '../lib/storage'

export function useHabits() {
  const [logs, setLogs] = useState(getHabitLogs)
  const today = getTodayKey()
  const todayHabits = logs[today] || {}

  const toggleHabit = useCallback((id: string) => {
    setLogs(prev => {
      const updated = { ...prev }
      const dayHabits = { ...(updated[today] || {}) }
      dayHabits[id] = !dayHabits[id]
      updated[today] = dayHabits
      setHabitLogs(updated)
      return updated
    })
  }, [today])

  const checkedCount = Object.values(todayHabits).filter(Boolean).length

  return { logs, today, todayHabits, toggleHabit, checkedCount }
}
