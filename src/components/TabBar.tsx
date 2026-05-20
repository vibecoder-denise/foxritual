import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Dumbbell, CalendarDays, BookOpen, Utensils, User } from 'lucide-react'

const tabs = [
  { path: '/', label: 'Главная', Icon: Home },
  { path: '/workout', label: 'Тренировка', Icon: Dumbbell },
  { path: '/planner', label: 'Планер', Icon: CalendarDays },
  { path: '/diary', label: 'Дневник', Icon: BookOpen },
  { path: '/recipes', label: 'Еда', Icon: Utensils },
  { path: '/profile', label: 'Профиль', Icon: User },
]

export default function TabBar() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="tab-bar fixed bottom-0 left-0 right-0 z-50 safe-bottom">
      <div className="flex items-center justify-around max-w-lg mx-auto h-16">
        {tabs.map(({ path, label, Icon }) => {
          const active = location.pathname === path
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 transition-colors duration-200 ${
                active ? 'text-chocolate-800' : 'text-latte-600'
              }`}
            >
              <Icon size={20} strokeWidth={active ? 2 : 1.5} />
              <span className={`text-[10px] ${active ? 'font-medium' : 'font-light'}`}>{label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
