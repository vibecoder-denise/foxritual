import { useMemo } from 'react'
import { getHabitLogs, getDiaryEntries } from '../lib/storage'

export function useProfileStats() {
  return useMemo(() => {
    const habitLogs = getHabitLogs()
    const diaryEntries = getDiaryEntries()
    const totalHabits = Object.values(habitLogs).reduce(
      (sum, day) => sum + Object.values(day).filter(Boolean).length,
      0
    )
    return { totalHabits, totalDiaries: Object.keys(diaryEntries).length }
  }, [])
}
