import React from 'react'

interface Props {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export default function GlassCard({ children, className = '', onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className={`glass-card rounded-4xl p-5 ${onClick ? 'cursor-pointer hover:bg-latte-200/30 transition-colors' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
