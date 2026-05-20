import { useState, useCallback } from 'react'
import { workouts } from '../data/workouts'
import { useWorkoutLogs } from '../hooks/useWorkoutLogs'
import { Check } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import DurationPicker from '../components/DurationPicker'
import DaySelector from '../components/DaySelector'
import VideoArea from '../components/VideoArea'
import ProgressGrid from '../components/ProgressGrid'

export default function Workout() {
  const { logs, addLog } = useWorkoutLogs()

  const [selectedDay, setSelectedDay] = useState(() =>
    logs.length < 30 ? logs.length + 1 : 30
  )
  const [duration, setDuration] = useState<10 | 20 | 30>(20)
  const [showVideo, setShowVideo] = useState(false)
  const [completed, setCompleted] = useState(() => logs.some(l => l.day === selectedDay))

  const workout = workouts[selectedDay - 1]

  const handleComplete = useCallback(() => {
    addLog({ day: selectedDay, duration, completedAt: new Date().toISOString() })
    setCompleted(true)
  }, [selectedDay, duration, addLog])

  const handleSelectDay = useCallback((day: number) => {
    setSelectedDay(day)
    setShowVideo(false)
    setCompleted(logs.some(l => l.day === day))
  }, [logs])

  return (
    <div className="px-5 pt-6 pb-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-serif font-light text-chocolate-900 mb-1">Пилатес у окна</h1>
      <p className="text-sm text-latte-600 font-light mb-5">30-дневная программа</p>

      <DaySelector
        day={selectedDay}
        level={workout.level}
        onPrev={() => handleSelectDay(Math.max(1, selectedDay - 1))}
        onNext={() => handleSelectDay(Math.min(30, selectedDay + 1))}
      />

      <GlassCard className="mb-4">
        <h2 className="text-xl font-serif text-chocolate-900 mb-1">{workout.title}</h2>
        <p className="text-sm text-latte-600 font-light mb-3">{workout.description}</p>
        <div className="flex gap-2 mb-4 flex-wrap">
          <span className="text-[10px] bg-khaki-100 text-khaki-700 px-2.5 py-1 rounded-full">{workout.focus}</span>
          {workout.tags.map(t => (
            <span key={t} className="text-[10px] bg-cream-200 text-cream-800 px-2.5 py-1 rounded-full">{t}</span>
          ))}
        </div>

        <DurationPicker duration={duration} onChange={setDuration} />

        <VideoArea
          showVideo={showVideo}
          title={workout.title}
          duration={duration}
          onStart={() => setShowVideo(true)}
        />

        {completed ? (
          <div className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-khaki-100 text-khaki-700">
            <Check size={18} />
            <span className="text-sm font-medium">Тренировка выполнена</span>
          </div>
        ) : (
          <button
            onClick={handleComplete}
            className="w-full py-3 rounded-2xl border-2 border-chocolate-800 text-chocolate-800 text-sm font-medium hover:bg-chocolate-800 hover:text-cream-50 transition-colors"
          >
            Отметить выполненной
          </button>
        )}
      </GlassCard>

      <ProgressGrid logs={logs} selectedDay={selectedDay} onSelectDay={handleSelectDay} />
    </div>
  )
}
