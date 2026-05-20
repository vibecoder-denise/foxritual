export interface Rank {
  title: string
  next: string
  progress: number
}

export const MILESTONES = [
  { title: 'Новичок', need: 0 },
  { title: 'Начинающая', need: 3 },
  { title: 'Любительница ритуалов', need: 7 },
  { title: 'Девушка дисциплины', need: 14 },
  { title: 'Богиня ритуалов', need: 21 },
  { title: 'Лисичка Фокс', need: 30 },
]

export function getRank(streak: number, total: number): Rank {
  if (total >= 30) return { title: 'Лисичка Фокс', next: 'Максимальный ранг!', progress: 1 }
  if (total >= 21) return { title: 'Богиня ритуалов', next: 'Лисичка Фокс (30)', progress: (total - 21) / 9 }
  if (total >= 14) return { title: 'Девушка дисциплины', next: 'Богиня ритуалов (21)', progress: (total - 14) / 7 }
  if (total >= 7) return { title: 'Любительница ритуалов', next: 'Девушка дисциплины (14)', progress: (total - 7) / 7 }
  if (total >= 3) return { title: 'Начинающая', next: 'Любительница ритуалов (7)', progress: (total - 3) / 4 }
  return { title: 'Новичок', next: 'Начинающая (3)', progress: total / 3 }
}
