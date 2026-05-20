import React from 'react'
import { Check } from 'lucide-react'

const MILESTONES = [
  { title: 'Новичок', need: 0 },
  { title: 'Начинающая', need: 3 },
  { title: 'Любительница ритуалов', need: 7 },
  { title: 'Девушка дисциплины', need: 14 },
  { title: 'Богиня ритуалов', need: 21 },
  { title: 'Лисичка Фокс', need: 30 },
]

interface Props {
  rank: any
  totalWorkouts: number
}

export default function RankSection({ rank, totalWorkouts }: Props) {
  return (
    <div>
      <h3 className="text-base font-serif text-chocolate-900 mb-3">Путь к Лисичке Фокс</h3>
      <div className="mb-2">
        <div className="flex justify-between text-xs text-latte-600 mb-1">
          <span>{rank.title}</span>
          <span>{rank.next}</span>
        </div>
        <div className="h-2.5 bg-latte-300/40 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-chocolate-700 to-gold-400 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${Math.max(rank.progress * 100, 4)}%` }}
          />
        </div>
      </div>

      <div className="space-y-2 mt-4">
        {MILESTONES.map(m => {
          const achieved = totalWorkouts >= m.need
          return (
            <div key={m.title} className="flex items-center gap-2.5">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                achieved ? 'bg-chocolate-800' : 'bg-latte-300/40'
              }`}>
                {achieved && <Check size={12} className="text-cream-50" />}
              </div>
              <span className={`text-xs ${achieved ? 'text-chocolate-900 font-medium' : 'text-latte-600 font-light'}`}>
                {m.title}
              </span>
              <span className="text-[10px] text-latte-600 ml-auto">{m.need} тренировок</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
