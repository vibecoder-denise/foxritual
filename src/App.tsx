import { Routes, Route } from 'react-router-dom'
import TabBar from './components/TabBar'
import Home from './pages/Home'
import Workout from './pages/Workout'
import Planner from './pages/Planner'
import Diary from './pages/Diary'
import Recipes from './pages/Recipes'
import Profile from './pages/Profile'

export default function App() {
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
