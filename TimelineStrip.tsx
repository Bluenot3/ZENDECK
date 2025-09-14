'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Circle, ArrowRight } from 'lucide-react'

interface TimelineItem {
  label: string
  status: 'completed' | 'current' | 'upcoming'
  date?: string
}

interface TimelineStripProps {
  items: TimelineItem[]
  className?: string
}

export function TimelineStrip({ items, className = '' }: TimelineStripProps) {
  return (
    <div className={`liquid-glass subtle-grain p-6 ${className}`}>
      <div className="flex items-center justify-between">
        {items.map((item, index) => (
          <div key={index} className="flex items-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className={`w-12 h-12 rounded-full liquid-glass flex items-center justify-center mb-2 ${
                item.status === 'completed' ? 'bg-green-500/20 border-green-500/30' :
                item.status === 'current' ? 'bg-[var(--zenA)]/20 border-[var(--zenA)]/30' :
                'bg-[var(--zen-muted)] border-[var(--zen-glass-border)]'
              }`}>
                {item.status === 'completed' ? (
                  <CheckCircle className="w-6 h-6 text-green-400" />
                ) : item.status === 'current' ? (
                  <Circle className="w-6 h-6 text-[var(--zenA)]" />
                ) : (
                  <Circle className="w-6 h-6 text-[var(--zen-text)]/30" />
                )}
              </div>
              <div className="text-center max-w-[120px]">
                <div className={`text-sm font-medium ${
                  item.status === 'completed' ? 'text-green-400' :
                  item.status === 'current' ? 'text-[var(--zenA)]' :
                  'text-[var(--zen-text)]/50'
                }`}>
                  {item.label}
                </div>
                {item.date && (
                  <div className="text-xs text-[var(--zen-text)]/50 mt-1">
                    {item.date}
                  </div>
                )}
              </div>
            </motion.div>
            
            {index < items.length - 1 && (
              <div className="flex-1 flex items-center justify-center px-4">
                <ArrowRight className="w-4 h-4 text-[var(--zen-text)]/30" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}