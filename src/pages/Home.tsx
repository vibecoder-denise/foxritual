import { useNavigate, type NavigateFunction } from 'react-router-dom'
import { Dumbbell, CalendarDays, BookOpen, Utensils, Sparkles, Music } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import { useHabits } from '../hooks/useHabits'
import { useStreak } from '../hooks/useStreak'
import { HABITS } from '../data/habits'
import { workouts } from '../data/workouts'

function TodayProgress({ checkedCount }: { checkedCount: number }) {
  const { rank } = useStreak()
  const totalHabits = HABITS.length

  return (
    <GlassCard className="mb-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs text-latte-600 font-light">Сегодня</p>
          <p className="text-sm text-chocolate-900 font-medium">
            {new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-gold-200/40 px-3 py-1.5 rounded-full">
          <Sparkles size={14} className="text-gold-600" />
          <span className="text-xs font-medium text-chocolate-800">{rank.title}</span>
        </div>
      </div>
      <div>
        <div className="flex justify-between text-xs text-latte-600 mb-1">
          <span>Ритуалы дня</span>
          <span>{checkedCount}/{totalHabits}</span>
        </div>
        <div className="h-2 bg-latte-300/40 rounded-full overflow-hidden">
          <div
            className="h-full bg-chocolate-700 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(checkedCount / totalHabits) * 100}%` }}
          />
        </div>
      </div>
    </GlassCard>
  )
}

function TodayWorkout({ navigate, completedDays }: { navigate: NavigateFunction; completedDays: number }) {
  const nextDay = completedDays < 30 ? completedDays + 1 : 30
  const workout = workouts[nextDay - 1]

  return (
    <GlassCard onClick={() => navigate('/workout')} className="mb-5">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-chocolate-800/10 flex items-center justify-center flex-shrink-0">
          <Dumbbell size={22} className="text-chocolate-800" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-latte-600 font-light mb-0.5">День {nextDay} из 30</p>
          <h3 className="text-lg font-serif text-chocolate-900">{workout.title}</h3>
          <p className="text-xs text-latte-600 font-light mt-0.5 line-clamp-2">{workout.description}</p>
          <div className="flex gap-2 mt-2">
            <span className="text-[10px] bg-khaki-100 text-khaki-700 px-2 py-0.5 rounded-full">{workout.focus}</span>
            <span className="text-[10px] bg-cream-200 text-cream-800 px-2 py-0.5 rounded-full">{workout.level}</span>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

function QuickLinks({ navigate, checkedCount, streak }: { navigate: NavigateFunction; checkedCount: number; streak: number }) {
  const links = [
    { label: 'Планер', icon: CalendarDays, subtext: `${checkedCount} ритуалов`, path: '/planner' },
    { label: 'Дневник', icon: BookOpen, subtext: 'Настроение', path: '/diary' },
    { label: 'Рецепты', icon: Utensils, subtext: 'Clean eating', path: '/recipes' },
    { label: 'Профиль', icon: Sparkles, subtext: `${streak} дней подряд`, path: '/profile' },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 mb-5">
      {links.map(({ label, icon: Icon, subtext, path }) => (
        <GlassCard key={path} onClick={() => navigate(path)} className="rounded-3xl p-4">
          <Icon size={20} className="text-chocolate-700 mb-2" />
          <p className="text-sm font-medium text-chocolate-900">{label}</p>
          <p className="text-xs text-latte-600 font-light">{subtext}</p>
        </GlassCard>
      ))}
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { checkedCount } = useHabits()
  const { streak, totalWorkouts } = useStreak()

  return (
    <div className="px-5 pt-6 pb-4 max-w-lg mx-auto">
      <div className="mb-6">
        <p className="text-latte-600 text-sm font-light tracking-wide">Добро пожаловать</p>
        <h1 className="text-3xl font-serif font-light text-chocolate-900 mt-1">Твой ритуал</h1>
      </div>

      <TodayProgress checkedCount={checkedCount} />
      <TodayWorkout navigate={navigate} completedDays={totalWorkouts} />
      <QuickLinks navigate={navigate} checkedCount={checkedCount} streak={streak} />

      <GlassCard>
        <div className="flex items-center gap-3 mb-3">
          <Music size={18} className="text-chocolate-700" />
          <h3 className="text-base font-serif text-chocolate-900">Плейлист для концентрации</h3>
        </div>
        <iframe
          className="w-full rounded-2xl"
          style={{ height: '120px' }}
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          src="https://music.yandex.ru/iframe/playlist/yamusic-playlist/3"
          title="Яндекс Музыка"
        />
      </GlassCard>
    </div>
  )
}
