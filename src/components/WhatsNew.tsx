import { X, Sparkles, Smartphone, UserRound, ShieldCheck } from 'lucide-react'
import { lsGet, lsSet } from '../lib/storage'

const CURRENT_VERSION = '1.2'
const STORAGE_KEY = 'whats_new_seen_v'

export function shouldShowWhatsNew(): boolean {
  const seen = lsGet<string>(STORAGE_KEY, '')
  return seen !== CURRENT_VERSION
}

export function markWhatsNewSeen(): void {
  lsSet(STORAGE_KEY, CURRENT_VERSION)
}

interface Props {
  onClose: () => void
}

const updates = [
  {
    icon: UserRound,
    title: 'Персональное приветствие',
    desc: 'При первом запуске теперь можно ввести своё имя',
  },
  {
    icon: Smartphone,
    title: 'Работает как приложение',
    desc: 'Добавь FoxRitual на главный экран телефона через браузер',
  },
  {
    icon: ShieldCheck,
    title: 'Стабильная работа',
    desc: 'Исправлены ошибки загрузки, настроен надёжный сервер',
  },
]

export default function WhatsNew({ onClose }: Props) {
  function handleClose() {
    markWhatsNewSeen()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="absolute inset-0 bg-chocolate-900/30 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-lg bg-cream-50 rounded-t-3xl px-6 pt-6 pb-10 shadow-xl">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full text-latte-600 hover:bg-latte-200/40 transition-colors">
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={16} className="text-gold-500" />
          <span className="font-sans text-xs text-latte-600 uppercase tracking-wider">
            Обновление {CURRENT_VERSION}
          </span>
        </div>

        <h2 className="font-serif text-2xl text-chocolate-900 mb-5">Что нового</h2>

        <div className="flex flex-col gap-4">
          {updates.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-2xl bg-chocolate-800/8 flex items-center justify-center flex-shrink-0">
                <Icon size={17} className="text-chocolate-700" />
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-chocolate-900">{title}</p>
                <p className="font-sans text-xs text-latte-600 font-light leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleClose}
          className="mt-7 w-full py-3.5 bg-chocolate-800 text-cream-50 font-sans text-sm font-medium rounded-2xl active:opacity-80 transition-opacity">
          Отлично!
        </button>
      </div>
    </div>
  )
}
