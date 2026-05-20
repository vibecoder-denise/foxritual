import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCalendar } from '../hooks/useCalendar'
import type { HabitLogsByDate } from '../lib/storage'
import { HABITS } from '../data/habits'

interface Props {
  logs: HabitLogsByDate
  today: string
}

export default function CalendarGrid({ logs, today }: Props) {
  const { calendarDays, monthName, changeMonth } = useCalendar()

  const getIntensity = (date: string) => {
    const dayHabits = logs[date]
    if (!dayHabits) return 0
    return Object.values(dayHabits).filter(Boolean).length / HABITS.length
  }

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => changeMonth(-1)} className="p-1.5 rounded-full hover:bg-latte-300/30">
          <ChevronLeft size={18} className="text-chocolate-800" />
        </button>
        <h3 className="text-base font-serif text-chocolate-900 capitalize">{monthName}</h3>
        <button onClick={() => changeMonth(1)} className="p-1.5 rounded-full hover:bg-latte-300/30">
          <ChevronRight size={18} className="text-chocolate-800" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(d => (
          <div key={d} className="text-center text-[10px] text-latte-600 font-light py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 mb-3">
        {calendarDays.map((cell, i) => {
          const intensity = getIntensity(cell.date)
          const isToday = cell.date === today

          return (
            <div
              key={i}
              className={`aspect-square rounded-lg flex items-center justify-center text-[11px] transition-colors ${
                !cell.inMonth ? 'text-latte-400/40' : 'text-chocolate-900 font-light'
              } ${isToday ? 'ring-1 ring-chocolate-800 font-medium' : ''}`}
              style={cell.inMonth && intensity > 0 ? {
                backgroundColor: `rgba(138, 74, 40, ${0.15 + intensity * 0.7})`,
                color: intensity > 0.5 ? '#fdfaf5' : '#3d2414',
              } : undefined}
            >
              {cell.day}
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-2 text-[10px] text-latte-600">
        <span>Мало</span>
        <div className="flex gap-0.5">
          {[0.15, 0.35, 0.55, 0.75, 0.95].map((o, i) => (
            <div key={i} className="w-3 h-3 rounded-sm" style={{ backgroundColor: `rgba(138, 74, 40, ${o})` }} />
          ))}
        </div>
        <span>Все ритуалы</span>
      </div>
    </>
  )
}
