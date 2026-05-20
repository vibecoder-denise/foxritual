export interface Habit {
  id: string
  label: string
  icon: string
}

export const HABITS: Habit[] = [
  { id: 'steps', label: '10 000 шагов', icon: '🥿' },
  { id: 'water', label: '2 л воды', icon: '💧' },
  { id: 'brush', label: 'Сухая щётка / скраб', icon: '🪒' },
  { id: 'stretch', label: 'Растяжка', icon: '🧘' },
  { id: 'reading', label: 'Чтение 15 мин', icon: '📖' },
  { id: 'nosugar', label: 'Без сахара', icon: '🍵' },
]
