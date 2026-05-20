export interface CalendarDay {
  date: string
  day: number
  inMonth: boolean
}

export function buildCalendarDays(year: number, month: number): CalendarDay[] {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startDow = (firstDay.getDay() + 6) % 7
  const days: CalendarDay[] = []

  for (let i = startDow - 1; i >= 0; i--) {
    const d = new Date(year, month, -i)
    days.push({ date: d.toISOString().slice(0, 10), day: d.getDate(), inMonth: false })
  }

  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d).toISOString().slice(0, 10)
    days.push({ date, day: d, inMonth: true })
  }

  for (let d = 1; d <= 42 - days.length; d++) {
    const date = new Date(year, month + 1, d).toISOString().slice(0, 10)
    days.push({ date, day: d, inMonth: false })
  }

  return days
}

export function formatMonthName(year: number, month: number): string {
  return new Date(year, month).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
}
