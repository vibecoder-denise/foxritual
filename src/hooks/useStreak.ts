import { useMemo } from 'react'
import { getWorkoutLogs, calcStreak } from '../lib/storage'
import { getRank } from '../lib/ranks'

export function useStreak() {
  const workoutLogs = getWorkoutLogs()
  const streak = useMemo(() => calcStreak(), [workoutLogs.length])
  const totalWorkouts = workoutLogs.length
  const rank = useMemo(() => getRank(streak, totalWorkouts), [streak, totalWorkouts])

  return { streak, totalWorkouts, rank }
}
