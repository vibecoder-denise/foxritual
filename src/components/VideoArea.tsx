import { Play } from 'lucide-react'

interface Props {
  showVideo: boolean
  title: string
  duration: number
  onStart: () => void
}

export default function VideoArea({ showVideo, title, duration, onStart }: Props) {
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
