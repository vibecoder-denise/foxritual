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

function hasCompletedOnboarding(): boolean {
  const profile = lsGet<{ name?: string } | null>('profile', null)
  return profile !== null && profile.name !== undefined
}

export default function App() {
  const [onboarded, setOnboarded] = useState(hasCompletedOnboarding)

  if (!onboarded) {
    return <Onboarding onComplete={() => setOnboarded(true)} />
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
    </div>
  )
}
