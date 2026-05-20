import React from 'react'

const MOODS = [
  { emoji: '😢', label: 'Грустно', score: 1 },
  { emoji: '😔', label: 'Не очень', score: 2 },
  { emoji: '😐', label: 'Нормально', score: 3 },
  { emoji: '😊', label: 'Хорошо', score: 4 },
  { emoji: '🥰', label: 'Отлично', score: 5 },
]

interface Props {
  score: number
  onSelect: (score: number, emoji: string) => void
}

export default function MoodSelector({ score, onSelect }: Props) {
  return (
    <div className="flex justify-between gap-2">
      {MOODS.map(m => (
        <button
          key={m.score}
          onClick={() => onSelect(m.score, m.emoji)}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-200 flex-1 ${
            score === m.score ? 'bg-chocolate-800/10 scale-110' : 'hover:bg-latte-300/20'
          }`}
        >
          <span className="text-2xl">{m.emoji}</span>
          <span className={`text-[9px] ${score === m.score ? 'text-chocolate-900 font-medium' : 'text-latte-600 font-light'}`}>
            {m.label}
          </span>
        </button>
      ))}
    </div>
  )
}
