import { useState, useMemo } from 'react'
import { getProfile, setProfile, getHabitLogs, getDiaryEntries } from '../lib/storage'
import { Flame, Trophy, Calendar, Heart, Music, Edit3, Check, X } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import StatCard from '../components/StatCard'
import RankSection from '../components/RankSection'
import { useStreak } from '../hooks/useStreak'

function ProfileHeader({ profile, setProfileState }: any) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile.name)
  const { rank } = useStreak()

  const handleSave = () => {
    const updated = { ...profile, name }
    setProfileState(updated)
    setProfile(updated)
    setEditing(false)
  }

  return (
    <GlassCard className="rounded-4xl p-6 mb-5 text-center">
      <div className="w-20 h-20 rounded-full bg-chocolate-800/10 flex items-center justify-center mx-auto mb-3">
        <Heart size={32} className="text-chocolate-800" />
      </div>

      {editing ? (
        <div className="flex items-center gap-2 justify-center mb-2">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="bg-latte-300/20 rounded-xl px-3 py-1.5 text-sm text-chocolate-900 text-center focus:outline-none focus:ring-1 focus:ring-chocolate-800/30"
            autoFocus
          />
          <button onClick={handleSave} className="p-1.5 rounded-full bg-chocolate-800 text-cream-50">
            <Check size={14} />
          </button>
          <button onClick={() => setEditing(false)} className="p-1.5 rounded-full bg-latte-300/30 text-chocolate-800">
            <X size={14} />
          </button>
        </div>
      ) : (
        <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 mx-auto mb-2 group">
          <h2 className="text-xl font-serif text-chocolate-900">{profile.name}</h2>
          <Edit3 size={14} className="text-latte-600 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      )}

      <div className="inline-flex items-center gap-1.5 bg-gold-200/40 px-3 py-1.5 rounded-full">
        <Trophy size={14} className="text-gold-600" />
        <span className="text-xs font-medium text-chocolate-800">{rank.title}</span>
      </div>
    </GlassCard>
  )
}

export default function Profile() {
  const [profile, setProfileState] = useState(getProfile)
  const { streak, totalWorkouts, rank } = useStreak()

  const stats = useMemo(() => {
    const habitLogs = getHabitLogs()
    const diaryEntries = getDiaryEntries()
    const totalHabits = Object.values(habitLogs).reduce((sum, day) => sum + Object.values(day).filter(Boolean).length, 0)
    return { totalHabits, totalDiaries: Object.keys(diaryEntries).length }
  }, [])

  return (
    <div className="px-5 pt-6 pb-4 max-w-lg mx-auto">
      <ProfileHeader profile={profile} setProfileState={setProfileState} />

      <div className="grid grid-cols-2 gap-3 mb-5">
        <StatCard Icon={Flame} value={streak} label="Дней подряд" color="gold" />
        <StatCard Icon={Calendar} value={totalWorkouts} label="Тренировок" color="chocolate" />
        <StatCard Icon={Heart} value={stats.totalHabits} label="Ритуалов" color="chocolate" />
        <StatCard Icon={Trophy} value={stats.totalDiaries} label="Записей" color="chocolate" />
      </div>

      <GlassCard className="mb-5">
        <RankSection rank={rank} totalWorkouts={totalWorkouts} />
      </GlassCard>

      <GlassCard>
        <div className="flex items-center gap-2 mb-3">
          <Music size={18} className="text-chocolate-700" />
          <h3 className="text-base font-serif text-chocolate-900">Музыка для растяжки</h3>
        </div>
        <iframe
          className="w-full rounded-2xl"
          style={{ height: '120px' }}
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          src="https://music.yandex.ru/iframe/playlist/yamusic-playlist/10094668"
          title="Яндекс Музыка — Растяжка"
        />
      </GlassCard>
    </div>
  )
}
