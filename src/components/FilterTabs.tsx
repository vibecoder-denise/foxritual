import React from 'react'

interface Props {
  items: { id: string; label: string }[]
  active: string
  onChange: (id: string) => void
  size?: 'sm' | 'md'
}

export default function FilterTabs({ items, active, onChange, size = 'md' }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
      {items.map(item => (
        <button
          key={item.id}
          onClick={() => onChange(item.id)}
          className={`px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap transition-all duration-200 ${
            active === item.id
              ? 'bg-chocolate-800 text-cream-50 font-medium'
              : 'bg-latte-300/30 text-chocolate-800 font-light hover:bg-latte-300/50'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
