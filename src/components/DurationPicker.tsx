import React from 'react'
import { Clock } from 'lucide-react'

interface Props {
  duration: 10 | 20 | 30
  onChange: (d: 10 | 20 | 30) => void
}

const DURATIONS = [10, 20, 30] as const

export default function DurationPicker({ duration, onChange }: Props) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <Clock size={16} className="text-latte-600" />
      {DURATIONS.map(d => (
        <button
          key={d}
          onClick={() => onChange(d as 10 | 20 | 30)}
          className={`px-4 py-1.5 rounded-full text-xs transition-all duration-200 ${
            duration === d
              ? 'bg-chocolate-800 text-cream-50 font-medium'
              : 'bg-latte-300/40 text-chocolate-800 font-light hover:bg-latte-300/60'
          }`}
        >
          {d} мин
        </button>
      ))}
    </div>
  )
}
