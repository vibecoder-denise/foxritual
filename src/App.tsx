import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { lsGet } from './lib/storage'
import TabBar from './components/TabBar'
import Home from './pages/Home'
import Workout from './pages/Workout'
import Planner from './pages/Planner'
import Diary from './pages/Diary'
import Recipes from './pages/Recipes'
import Profile from './pages/Profile'
import Onboarding from './pages/Onboarding'
import WhatsNew, { shouldShowWhatsNew } from './components/WhatsNew'

function hasCompletedOnboarding(): boolean {
  const profile = lsGet<{ name?: string } | null>('profile', null)
  return profile !== null && profile.name !== undefined
}

export default function App() {
  const [onboarded, setOnboarded] = useState(hasCompletedOnboarding)
  const [showWhatsNew, setShowWhatsNew] = useState(() => onboarded && shouldShowWhatsNew())

  function handleOnboardingComplete() {
    setOnboarded(true)
    setShowWhatsNew(shouldShowWhatsNew())
  }

  if (!onboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />
  }

  return (
    <div className="flex flex-col min-h-[100dvh] bg-cream-50">
      <main className="flex-1 pb-20 overflow-y-auto scrollbar-hide">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workout" element={<Workout />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <TabBar />
      {showWhatsNew && <WhatsNew onClose={() => setShowWhatsNew(false)} />}
    </div>
  )
}
