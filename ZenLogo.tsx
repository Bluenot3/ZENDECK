'use client'

import { motion } from 'framer-motion'

interface ZenLogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function ZenLogo({ className = '', showText = true, size = 'md' }: ZenLogoProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12'
  }

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-lg'
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`flex items-center gap-2 ${className}`}
    >
      <div className={`relative ${sizeClasses[size]}`}>
        {/* Z Logo - Abstract geometric pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--zenA)] via-[var(--zenB)] to-[var(--zenC)] rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">Z</span>
        </div>
        {/* Geometric accent lines */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1 left-1 right-1 bottom-1 border border-white/20 rounded-lg"></div>
          <div className="absolute top-2 left-2 w-2 h-0.5 bg-white/40"></div>
          <div className="absolute bottom-2 right-2 w-2 h-0.5 bg-white/40"></div>
        </div>
      </div>
      
      {showText && (
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className={`font-bold bg-gradient-to-r from-[var(--zenA)] via-[var(--zenB)] to-[var(--zenC)] bg-clip-text text-transparent ${textSizes[size]}`}
        >
          ZEN AI Co.
        </motion.span>
      )}
    </motion.div>
  )
}