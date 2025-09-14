'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  description?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  icon?: React.ReactNode
  color?: 'zenA' | 'zenB' | 'zenC'
  className?: string
}

export function StatCard({
  title,
  value,
  description,
  trend,
  trendValue,
  icon,
  color = 'zenA',
  className = ''
}: StatCardProps) {
  const colorMap = {
    zenA: 'var(--zenA)',
    zenB: 'var(--zenB)',
    zenC: 'var(--zenC)'
  }

  const trendIcon = {
    up: TrendingUp,
    down: TrendingDown,
    neutral: Minus
  }

  const TrendIcon = trend ? trendIcon[trend] : null

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`liquid-glass subtle-grain prismatic-edge liquid-glass-highlight p-4 ${className}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[var(--zen-text)] mb-1">
            {title}
          </h3>
          <div className="text-xl font-bold" style={{ color: colorMap[color] }}>
            {value}
          </div>
        </div>
        {icon && (
          <div className="p-2 rounded-lg liquid-glass">
            {icon}
          </div>
        )}
      </div>
      
      {description && (
        <p className="text-xs text-[var(--zen-text)]/70 mb-2">
          {description}
        </p>
      )}
      
      {trend && trendValue && TrendIcon && (
        <div className="flex items-center gap-2 text-xs">
          <TrendIcon 
            className={`w-3 h-3 ${
              trend === 'up' ? 'text-green-400' : 
              trend === 'down' ? 'text-red-400' : 
              'text-gray-400'
            }`} 
          />
          <span className={
            trend === 'up' ? 'text-green-400' : 
            trend === 'down' ? 'text-red-400' : 
            'text-gray-400'
          }>
            {trendValue}
          </span>
        </div>
      )}
    </motion.div>
  )
}