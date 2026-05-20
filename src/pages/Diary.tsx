import { useState, useCallback, useMemo } from 'react'
import { getDiaryEntries, setDiaryEntry, getTodayKey } from '../lib/storage'
import type { DiaryEntry } from '../lib/storage'
import { Zap } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import MoodSelector from '../components/MoodSelector'

export default function Diary() {
  const today = getTodayKey()
  const entries = getDiaryEntries()
  const existing = entries[today]

  const [moodEmoji, setMoodEmoji] = useState(existing?.moodEmoji || '')
  const [moodScore, setMoodScore] = useState(existing?.moodScore || 3)
  const [noteBefore, setNoteBefore] = useState(existing?.noteBefore || '')
  const [noteAfter, setNoteAfter] = useState(existing?.noteAfter || '')
  const [workoutDone, setWorkoutDone] = useState(existing?.workoutDone || false)
  const [saved, setSaved] = useState(!!existing)

  const handleSave = useCallback(() => {
    const entry: DiaryEntry = { date: today, moodEmoji, moodScore, noteBefore, noteAfter, workoutDone }
    setDiaryEntry(entry)
    setSaved(true)
  }, [today, moodEmoji, moodScore, noteBefore, noteAfter, workoutDone])

  const recentEntries = useMemo(
    () => Object.values(entries).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7),
    [entries]
  )

  return (
    <div className="px-5 pt-6 pb-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-serif font-light text-chocolate-900 mb-1">Дневник настроения</h1>
      <p className="text-sm text-latte-600 font-light mb-5">Как ты себя чувствуешь?</p>

      <GlassCard className="mb-4">
        <h2 className="text-base font-serif text-chocolate-900 mb-3">Настроение сегодня</h2>
        <MoodSelector score={moodScore} onSelect={(s, e) => { setMoodScore(s); setMoodEmoji(e) }} />
      </GlassCard>

      <GlassCard className="mb-4">
        <h2 className="text-base font-serif text-chocolate-900 mb-3">Заметки</h2>
        <div className="mb-3">
          <label className="text-xs text-latte-600 font-light mb-1 block">До тренировки</label>
          <textarea
            value={noteBefore}
            onChange={e => setNoteBefore(e.target.value)}
            placeholder="Как ты себя чувствуешь..."
            className="w-full bg-latte-300/20 rounded-2xl p-3 text-sm text-chocolate-900 placeholder:text-latte-400 font-light resize-none h-20 focus:outline-none focus:ring-1 focus:ring-chocolate-800/30"
          />
        </div>
        <div className="mb-3">
          <label className="text-xs text-latte-600 font-light mb-1 block">После тренировки</label>
          <textarea
            value={noteAfter}
            onChange={e => setNoteAfter(e.target.value)}
            placeholder="Что изменилось..."
            className="w-full bg-latte-300/20 rounded-2xl p-3 text-sm text-chocolate-900 placeholder:text-latte-400 font-light resize-none h-20 focus:outline-none focus:ring-1 focus:ring-chocolate-800/30"
          />
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={workoutDone} onChange={e => setWorkoutDone(e.target.checked)} />
          <span className="text-sm text-chocolate-900 font-light">Тренировка выполнена</span>
        </label>
      </GlassCard>

      <button
        onClick={handleSave}
        className={`w-full py-3 rounded-2xl text-sm font-medium transition-colors mb-5 ${
          saved ? 'bg-khaki-100 text-khaki-700' : 'bg-chocolate-800 text-cream-50 hover:bg-chocolate-700'
        }`}
      >
        {saved ? 'Сохранено' : 'Сохранить запись'}
      </button>

      {recentEntries.length > 0 && (
        <GlassCard>
          <h2 className="text-base font-serif text-chocolate-900 mb-3">Последние записи</h2>
          <div className="space-y-2">
            {recentEntries.map(e => (
              <div key={e.date} className="flex items-center gap-3 p-2.5 rounded-2xl bg-latte-300/20">
                <span className="text-xl">{e.moodEmoji || '📝'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-latte-600 font-light">{new Date(e.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}</p>
                  {e.noteBefore && <p className="text-xs text-chocolate-900 font-light truncate">До: {e.noteBefore}</p>}
                  {e.noteAfter && <p className="text-xs text-chocolate-900 font-light truncate">После: {e.noteAfter}</p>}
                </div>
                {e.workoutDone && <Zap size={14} className="text-gold-500 flex-shrink-0" />}
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  )
}
