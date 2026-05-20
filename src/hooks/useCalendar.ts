import { useState, useMemo } from 'react'
import { buildCalendarDays, formatMonthName } from '../lib/calendarUtils'

export function useCalendar() {
  const [viewMonth, setViewMonth] = useState(() => {
    const d = new Date()
    return { year: d.getFullYear(), month: d.getMonth() }
  })

  const calendarDays = useMemo(
    () => buildCalendarDays(viewMonth.year, viewMonth.month),
    [viewMonth]
  )

  const monthName = formatMonthName(viewMonth.year, viewMonth.month)

  const changeMonth = (delta: number) => {
    setViewMonth(prev => {
      const d = new Date(prev.year, prev.month + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }

  return { calendarDays, monthName, changeMonth }
}
