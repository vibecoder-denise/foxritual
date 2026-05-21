import { AlertTriangle, X } from 'lucide-react'

interface Props {
  onConfirm: () => void
  onCancel: () => void
}

export default function ResetConfirm({ onConfirm, onCancel }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="absolute inset-0 bg-chocolate-900/30 backdrop-blur-sm"
        onClick={onCancel}
      />

      <div className="relative w-full max-w-lg bg-cream-50 rounded-t-3xl px-6 pt-6 pb-10 shadow-xl">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-2 rounded-full text-latte-600 hover:bg-latte-200/40 transition-colors">
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center">
            <AlertTriangle size={18} className="text-red-500" />
          </div>
          <h2 className="font-serif text-xl text-chocolate-900">Начать заново?</h2>
        </div>

        <p className="font-sans text-sm text-latte-600 font-light leading-relaxed mb-2">
          Это действие сбросит весь твой прогресс:
        </p>

        <ul className="mb-6 flex flex-col gap-1.5">
          {[
            'Все выполненные тренировки',
            'Все записи в дневнике',
            'Все отметки ритуалов',
            'Серию дней подряд',
          ].map(item => (
            <li key={item} className="flex items-center gap-2 font-sans text-sm text-chocolate-800">
              <span className="w-1.5 h-1.5 rounded-full bg-chocolate-400 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>

        <p className="font-sans text-xs text-latte-500 font-light mb-5">
          Имя профиля сохранится. Это действие нельзя отменить.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3.5 bg-latte-200/60 text-chocolate-800 font-sans text-sm font-medium rounded-2xl active:opacity-80 transition-opacity">
            Отмена
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3.5 bg-red-500 text-white font-sans text-sm font-medium rounded-2xl active:opacity-80 transition-opacity">
            Сбросить
          </button>
        </div>
      </div>
    </div>
  )
}
