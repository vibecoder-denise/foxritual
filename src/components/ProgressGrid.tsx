import { workouts } from '../data/workouts'
import { type WorkoutLog } from '../lib/storage'
import { useStreak } from '../hooks/useStreak'
import GlassCard from './GlassCard'

interface Props {
  logs: WorkoutLog[]
  selectedDay: number
  onSelectDay: (day: number) => void
}

export default function ProgressGrid({ logs, selectedDay, onSelectDay }: Props) {
  const { streak } = useStreak()

  return (
    <GlassCard className="rounded-4xl p-5">
      <h3 className="text-base font-serif text-chocolate-900 mb-3">Прогресс</h3>
      <div className="grid grid-cols-10 gap-1.5">
        {workouts.map(w => {
          const done = logs.some(l => l.day === w.day)
          const isCurrent = w.day === selectedDay
          return (
            <button
              key={w.day}
              onClick={() => onSelectDay(w.day)}
              className={`w-full aspect-square rounded-lg text-[9px] flex items-center justify-center transition-all duration-200 ${
                done
                  ? 'bg-chocolate-800 text-cream-50'
                  : isCurrent
                  ? 'bg-gold-300/50 text-chocolate-900 ring-1 ring-chocolate-800'
                  : 'bg-latte-300/30 text-latte-600'
              }`}
            >
              {w.day}
            </button>
          )
        })}
      </div>
      <div className="flex items-center justify-between mt-3 text-xs text-latte-600">
        <span>{logs.length}/30 выполнено</span>
        <span>Серия: {streak} дн.</span>
      </div>
    </GlassCard>
  )
}
