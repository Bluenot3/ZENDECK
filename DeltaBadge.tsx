'use client'

import { motion } from 'framer-motion'
import { ArrowUp, ArrowRight } from 'lucide-react'

interface DeltaBadgeProps {
  from: number
  to: number
  label?: string
  className?: string
}

export function DeltaBadge({ from, to, label, className = '' }: DeltaBadgeProps) {
  const delta = to - from
  const percentage = ((delta / from) * 100).toFixed(0)
  
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`liquid-glass subtle-grain px-2 py-1 rounded-full inline-flex items-center gap-1 text-xs ${className}`}
    >
      <div className="flex items-center gap-1">
        <span className="text-xs text-[var(--zen-text)]/70">{from}</span>
        <ArrowRight className="w-2 h-2 text-[var(--zen-text)]/50" />
        <motion.span 
          className="text-xs font-bold text-[var(--zenA)]"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {to}
        </motion.span>
      </div>
      <div className="flex items-center gap-1 text-green-400">
        <ArrowUp className="w-2 h-2" />
        <span className="text-xs font-semibold">+{percentage}%</span>
      </div>
      {label && (
        <span className="text-xs text-[var(--zen-text)]/60">
          {label}
        </span>
      )}
    </motion.div>
  )
}