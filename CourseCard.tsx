'use client'

import { motion } from 'framer-motion'
import { Clock, Users, Award, Calendar } from 'lucide-react'

interface CourseCardProps {
  title: string
  duration: string
  audience: string
  features: string[]
  color: 'zenA' | 'zenB' | 'zenC'
  className?: string
}

export function CourseCard({ title, duration, audience, features, color, className = '' }: CourseCardProps) {
  const colorMap = {
    zenA: 'from-[var(--zenA)]/20 to-[var(--zenA)]/5 border-[var(--zenA)]/30',
    zenB: 'from-[var(--zenB)]/20 to-[var(--zenB)]/5 border-[var(--zenB)]/30',
    zenC: 'from-[var(--zenC)]/20 to-[var(--zenC)]/5 border-[var(--zenC)]/30'
  }

  const textColorMap = {
    zenA: 'text-[var(--zenA)]',
    zenB: 'text-[var(--zenB)]',
    zenC: 'text-[var(--zenC)]'
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className={`liquid-glass subtle-grain prismatic-edge liquid-glass-highlight p-6 h-full flex flex-col ${className}`}
    >
      <div className={`bg-gradient-to-br ${colorMap[color]} rounded-lg p-4 mb-4`}>
        <h3 className={`text-xl font-bold ${textColorMap[color]} mb-2`}>
          {title}
        </h3>
        <div className="flex items-center gap-4 text-sm text-[var(--zen-text)]/70">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{audience}</span>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <h4 className="font-semibold text-[var(--zen-text)] mb-3 flex items-center gap-2">
          <Award className="w-4 h-4" />
          Key Features
        </h4>
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-2 text-sm text-[var(--zen-text)]/80"
            >
              <div className={`w-1.5 h-1.5 rounded-full mt-1.5 ${textColorMap[color]}`} />
              <span>{feature}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`mt-4 silicone-button prismatic-edge text-center text-sm ${textColorMap[color]}`}
      >
        Learn More
      </motion.div>
    </motion.div>
  )
}