import { useState, useMemo } from 'react'

export function useCalendar() {
  const [viewMonth, setViewMonth] = useState(() => {
    const d = new Date()
    return { year: d.getFullYear(), month: d.getMonth() }
  })

  const calendarDays = useMemo(() => {
    const { year, month } = viewMonth
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDow = (firstDay.getDay() + 6) % 7
    const days: { date: string; day: number; inMonth: boolean }[] = []

    for (let i = startDow - 1; i >= 0; i--) {
      const d = new Date(year, month, -i)
      days.push({ date: d.toISOString().slice(0, 10), day: d.getDate(), inMonth: false })
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(year, month, d).toISOString().slice(0, 10)
      days.push({ date, day: d, inMonth: true })
    }

    const remaining = 42 - days.length
    for (let d = 1; d <= remaining; d++) {
      const date = new Date(year, month + 1, d).toISOString().slice(0, 10)
      days.push({ date, day: d, inMonth: false })
    }

    return days
  }, [viewMonth])

  const monthName = new Date(viewMonth.year, viewMonth.month).toLocaleDateString('ru-RU', {
    month: 'long',
    year: 'numeric',
  })

  const changeMonth = (delta: number) => {
    setViewMonth(prev => {
      const d = new Date(prev.year, prev.month + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }

  return { calendarDays, monthName, changeMonth }
}
