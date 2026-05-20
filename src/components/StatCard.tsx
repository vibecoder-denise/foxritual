import React from 'react'
import { LucideIcon } from 'lucide-react'

interface Props {
  Icon: LucideIcon
  value: string | number
  label: string
  color?: 'chocolate' | 'gold' | 'khaki'
}

const colorMap = {
  chocolate: 'text-chocolate-700 bg-chocolate-800/10',
  gold: 'text-gold-500 bg-gold-200/20',
  khaki: 'text-khaki-600 bg-khaki-100/30',
}

export default function StatCard({ Icon, value, label, color = 'chocolate' }: Props) {
  const { icon, bg } = {
    icon: colorMap[color].split(' ')[0],
    bg: colorMap[color].split(' ')[1],
  }

  return (
    <div className="glass-card rounded-3xl p-4 text-center">
      <Icon size={20} className={`${icon} mx-auto mb-1.5`} />
      <p className="text-2xl font-serif text-chocolate-900">{value}</p>
      <p className="text-[10px] text-latte-600 font-light">{label}</p>
    </div>
  )
}
