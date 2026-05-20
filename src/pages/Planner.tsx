import { Flame } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import CalendarGrid from '../components/CalendarGrid'
import HabitItem from '../components/HabitItem'
import { useHabits } from '../hooks/useHabits'
import { HABITS } from '../data/habits'

export default function Planner() {
  const { logs, today, todayHabits, toggleHabit, checkedCount } = useHabits()

  return (
    <div className="px-5 pt-6 pb-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-serif font-light text-chocolate-900 mb-1">Планировщик ритуалов</h1>
      <p className="text-sm text-latte-600 font-light mb-5">Каждый день — маленькая победа</p>

      <GlassCard className="mb-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-serif text-chocolate-900">Сегодня</h2>
          <div className="flex items-center gap-1.5">
            <Flame size={14} className="text-gold-500" />
            <span className="text-xs text-chocolate-800 font-medium">{checkedCount}/{HABITS.length}</span>
          </div>
        </div>
        <div className="space-y-3">
          {HABITS.map(habit => (
            <HabitItem
              key={habit.id}
              habit={habit}
              checked={!!todayHabits[habit.id]}
              onChange={toggleHabit}
            />
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <CalendarGrid logs={logs} today={today} />
      </GlassCard>
    </div>
  )
}
