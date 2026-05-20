import React from 'react'
import type { Habit } from '../data/habits'

interface Props {
  habit: Habit
  checked: boolean
  onChange: (habitId: string) => void
}

export default function HabitItem({ habit, checked, onChange }: Props) {
  return (
    <label
      className={`flex items-center gap-3 p-3 rounded-2xl transition-colors cursor-pointer ${
        checked ? 'bg-chocolate-800/5' : 'bg-latte-300/20'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onChange(habit.id)}
      />
      <span className="text-lg">{habit.icon}</span>
      <span className={`text-sm ${checked ? 'text-chocolate-900 font-medium' : 'text-chocolate-900 font-light'}`}>
        {habit.label}
      </span>
    </label>
  )
}
