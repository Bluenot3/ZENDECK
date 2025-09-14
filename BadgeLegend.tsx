'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

interface BadgeItem {
  label: string
  color: string
  description: string
}

interface BadgeLegendProps {
  items: BadgeItem[]
  className?: string
}

export function BadgeLegend({ items, className = '' }: BadgeLegendProps) {
  return (
    <div className={`liquid-glass subtle-grain p-4 ${className}`}>
      <h3 className="text-sm font-semibold text-[var(--zen-text)] mb-3">
        Legend
      </h3>
      <div className="space-y-2">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-3"
          >
            <Badge 
              variant="outline" 
              className={`text-xs ${item.color} liquid-glass`}
            >
              {item.label}
            </Badge>
            <span className="text-xs text-[var(--zen-text)]/70">
              {item.description}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}