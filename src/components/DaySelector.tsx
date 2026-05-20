import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  day: number
  level: string
  onPrev: () => void
  onNext: () => void
}

export default function DaySelector({ day, level, onPrev, onNext }: Props) {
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
