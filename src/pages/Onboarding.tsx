import { useState } from 'react'
import { setProfile } from '../lib/storage'

interface Props {
  onComplete: () => void
}

export default function Onboarding({ onComplete }: Props) {
  const [name, setName] = useState('')
  const [step, setStep] = useState<'welcome' | 'name'>('welcome')

  function handleStart() {
    const trimmed = name.trim()
    setProfile({ name: trimmed || 'Лисичка', createdAt: new Date().toISOString() })
    onComplete()
  }

  return (
    <div className="min-h-[100dvh] bg-cream-50 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm flex flex-col items-center gap-5">

        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"
          className="w-20 h-20 drop-shadow-md">
          <rect width="64" height="64" rx="16" fill="#F5EFE6"/>
          <polygon points="10,30 20,8 30,28" fill="#5C3D2E"/>
          <polygon points="34,28 44,8 54,30" fill="#5C3D2E"/>
          <polygon points="13,28 20,13 27,27" fill="#E8C99A"/>
          <polygon points="37,27 44,13 51,28" fill="#E8C99A"/>
          <ellipse cx="32" cy="38" rx="20" ry="18" fill="#5C3D2E"/>
          <ellipse cx="32" cy="42" rx="12" ry="10" fill="#E8C99A"/>
          <ellipse cx="25" cy="36" rx="3" ry="3.5" fill="#2C1810"/>
          <ellipse cx="39" cy="36" rx="3" ry="3.5" fill="#2C1810"/>
          <circle cx="26.2" cy="34.8" r="1" fill="white"/>
          <circle cx="40.2" cy="34.8" r="1" fill="white"/>
          <ellipse cx="32" cy="43" rx="2.5" ry="2" fill="#2C1810"/>
          <path d="M29.5 45.5 Q32 47.5 34.5 45.5" stroke="#2C1810" strokeWidth="1.2"
            strokeLinecap="round" fill="none"/>
        </svg>

        {step === 'welcome' ? (
          <>
            <div className="flex flex-col items-center gap-1 text-center">
              <h1 className="font-serif text-4xl text-chocolate-900">Привет, лисичка</h1>
              <p className="font-sans text-sm text-chocolate-700 leading-relaxed font-light">
                FoxRitual — твоё пространство для<br/>пилатеса, ритуалов и заботы о себе
              </p>
            </div>

            <div className="w-full bg-white/60 rounded-2xl p-4 border border-gold-200 flex flex-col gap-2">
              <p className="font-sans text-xs text-latte-600 text-center uppercase tracking-wider">
                30 дней трансформации
              </p>
              <div className="flex justify-around">
                {['Пилатес', 'Ритуалы', 'Дневник'].map(item => (
                  <span key={item}
                    className="font-sans text-xs text-chocolate-800 bg-cream-100 px-3 py-1 rounded-full border border-gold-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep('name')}
              className="w-full py-4 bg-chocolate-800 text-cream-50 font-sans text-sm font-medium rounded-2xl active:opacity-80 transition-opacity">
              Начать путь
            </button>
          </>
        ) : (
          <>
            <div className="flex flex-col items-center gap-1 text-center">
              <h2 className="font-serif text-3xl text-chocolate-900">Как тебя зовут?</h2>
              <p className="font-sans text-sm text-latte-600 font-light">
                Это имя будет отображаться в твоём профиле
              </p>
            </div>

            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleStart()}
              placeholder="Твоё имя"
              autoFocus
              maxLength={30}
              className="w-full py-4 px-5 bg-white/70 border border-gold-300 rounded-2xl
                font-sans text-sm text-chocolate-900 placeholder-latte-500
                focus:outline-none focus:border-chocolate-400 text-center"
            />

            <button
              onClick={handleStart}
              className="w-full py-4 bg-chocolate-800 text-cream-50 font-sans text-sm font-medium rounded-2xl active:opacity-80 transition-opacity">
              {name.trim() ? `Привет, ${name.trim()}!` : 'Войти без имени'}
            </button>

            <button
              onClick={() => setStep('welcome')}
              className="font-sans text-xs text-latte-600 underline underline-offset-2">
              Назад
            </button>
          </>
        )}

      </div>
    </div>
  )
}
