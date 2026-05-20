import { useState, useCallback } from 'react'
import { workouts } from '../data/workouts'
import { getWorkoutLogs, addWorkoutLog } from '../lib/storage'
import { Play, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import DurationPicker from '../components/DurationPicker'
import { useStreak } from '../hooks/useStreak'

function DaySelector({ day, level, onPrev, onNext }: any) {
  return (
    <div className="flex items-center justify-between mb-4">
      <button onClick={onPrev} className="p-2 rounded-full hover:bg-latte-300/30 transition-colors">
        <ChevronLeft size={20} className="text-chocolate-800" />
      </button>
      <div className="text-center">
        <p className="text-3xl font-serif text-chocolate-900">День {day}</p>
        <p className="text-xs text-latte-600 font-light">{level}</p>
      </div>
      <button onClick={onNext} className="p-2 rounded-full hover:bg-latte-300/30 transition-colors">
        <ChevronRight size={20} className="text-chocolate-800" />
      </button>
    </div>
  )
}

function VideoArea({ showVideo, title, duration, onStart }: any) {
  if (!showVideo) {
    return (
      <button
        onClick={onStart}
        className="w-full py-3 rounded-2xl bg-chocolate-800 text-cream-50 text-sm font-medium flex items-center justify-center gap-2 hover:bg-chocolate-700 transition-colors mb-4"
      >
        <Play size={16} />
        Начать тренировку
      </button>
    )
  }

  return (
    <div className="rounded-2xl overflow-hidden bg-chocolate-900/5 aspect-video flex items-center justify-center mb-4">
      <div className="text-center p-6">
        <div className="w-16 h-16 rounded-full bg-chocolate-800/10 flex items-center justify-center mx-auto mb-3">
          <Play size={28} className="text-chocolate-800 ml-1" />
        </div>
        <p className="text-sm text-chocolate-900 font-medium">Видео: {title}</p>
        <p className="text-xs text-latte-600 font-light mt-1">{duration} минут</p>
        <p className="text-[10px] text-latte-600 mt-2">Демо-режим. Подключите VK Видео / Rutube</p>
      </div>
    </div>
  )
}

function ProgressGrid({ logs, selectedDay, onSelectDay }: any) {
  const { streak } = useStreak()

  return (
    <GlassCard className="rounded-4xl p-5">
      <h3 className="text-base font-serif text-chocolate-900 mb-3">Прогресс</h3>
      <div className="grid grid-cols-10 gap-1.5">
        {workouts.map(w => {
          const done = logs.some((l: any) => l.day === w.day)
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

export default function Workout() {
  const [selectedDay, setSelectedDay] = useState(() => {
    const logs = getWorkoutLogs()
    return logs.length < 30 ? logs.length + 1 : 30
  })
  const [duration, setDuration] = useState<10 | 20 | 30>(20)
  const [showVideo, setShowVideo] = useState(false)
  const [completed, setCompleted] = useState(() => getWorkoutLogs().some(l => l.day === selectedDay))

  const logs = getWorkoutLogs()
  const workout = workouts[selectedDay - 1]

  const handleComplete = useCallback(() => {
    addWorkoutLog({ day: selectedDay, duration, completedAt: new Date().toISOString() })
    setCompleted(true)
  }, [selectedDay, duration])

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

        <VideoArea showVideo={showVideo} title={workout.title} duration={duration} onStart={() => setShowVideo(true)} />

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
