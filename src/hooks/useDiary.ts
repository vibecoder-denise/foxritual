import { useState, useCallback, useMemo } from 'react'
import { getDiaryEntries, setDiaryEntry, getTodayKey, type DiaryEntry } from '../lib/storage'

export function useDiary() {
  const today = getTodayKey()
  const [entries, setEntries] = useState(() => getDiaryEntries())
  const existing = entries[today]

  const save = useCallback((entry: DiaryEntry) => {
    setDiaryEntry(entry)
    setEntries(getDiaryEntries())
  }, [])

  const recentEntries = useMemo(
    () => Object.values(entries).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7),
    [entries]
  )

  return { today, existing, recentEntries, save }
}
