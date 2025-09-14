'use client'

import { motion } from 'framer-motion'
import { ZenLogo } from './ZenLogo'

interface SlideHeaderProps {
  title?: string
  subtitle?: string
  className?: string
}

export function SlideHeader({ title, subtitle, className = '' }: SlideHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`flex items-center justify-between mb-6 ${className}`}
    >
      <ZenLogo size="md" />
      
      {(title || subtitle) && (
        <div className="text-right">
          {title && (
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-lg font-semibold text-[var(--zen-text)]"
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-sm text-[var(--zen-text)]/70"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      )}
    </motion.div>
  )
}