const PREFIX = 'foxritual_'

export function lsGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function lsSet(key: string, value: unknown): void {
  localStorage.setItem(PREFIX + key, JSON.stringify(value))
}

export type HabitLog = Record<string, boolean>
export type HabitLogsByDate = Record<string, HabitLog>

export function getHabitLogs(): HabitLogsByDate {
  return lsGet<HabitLogsByDate>('habits', {})
}

export function setHabitLogs(logs: HabitLogsByDate): void {
  lsSet('habits', logs)
}

export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

export interface DiaryEntry {
  date: string
  moodEmoji: string
  moodScore: number
  noteBefore: string
  noteAfter: string
  workoutDone: boolean
}

export function getDiaryEntries(): Record<string, DiaryEntry> {
  return lsGet<Record<string, DiaryEntry>>('diary', {})
}

export function setDiaryEntry(entry: DiaryEntry): void {
  const entries = getDiaryEntries()
  entries[entry.date] = entry
  lsSet('diary', entries)
}

export interface WorkoutLog {
  day: number
  duration: number
  completedAt: string
}

export function getWorkoutLogs(): WorkoutLog[] {
  return lsGet<WorkoutLog[]>('workouts', [])
}

export function addWorkoutLog(log: WorkoutLog): void {
  const logs = getWorkoutLogs()
  const idx = logs.findIndex(l => l.day === log.day)
  if (idx >= 0) logs[idx] = log
  else logs.push(log)
  lsSet('workouts', logs)
}

export function getStreak(): number {
  return lsGet<number>('streak', 0)
}

export function setStreak(n: number): void {
  lsSet('streak', n)
}

export function calcStreak(): number {
  const logs = getWorkoutLogs()
  if (logs.length === 0) return 0
  const days = [...new Set(logs.map(l => l.completedAt.slice(0, 10)))].sort().reverse()
  let streak = 1
  const today = new Date()
  const last = new Date(days[0])
  const diff = Math.floor((today.getTime() - last.getTime()) / 86400000)
  if (diff > 1) return 0
  for (let i = 1; i < days.length; i++) {
    const d1 = new Date(days[i - 1])
    const d2 = new Date(days[i])
    if (Math.floor((d1.getTime() - d2.getTime()) / 86400000) === 1) streak++
    else break
  }
  return streak
}

export interface UserProfile {
  name: string
  createdAt: string
}

export function getProfile(): UserProfile {
  return lsGet<UserProfile>('profile', { name: 'Моя страница', createdAt: new Date().toISOString() })
}

export function setProfile(p: UserProfile): void {
  lsSet('profile', p)
}

export function resetProgress(): void {
  lsSet('workouts', [])
  lsSet('habits', {})
  lsSet('diary', {})
  lsSet('streak', 0)
  const profile = getProfile()
  lsSet('profile', { ...profile, createdAt: new Date().toISOString() })
}

export { getRank } from './ranks'
