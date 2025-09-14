'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Mail, Phone, Calendar } from 'lucide-react'

interface CTAButton {
  label: string
  href: string
  icon?: React.ReactNode
  variant?: 'primary' | 'secondary'
}

interface CTAButtonsProps {
  buttons: CTAButton[]
  className?: string
}

export function CTAButtons({ buttons, className = '' }: CTAButtonsProps) {
  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'external':
        return <ExternalLink className="w-4 h-4" />
      case 'mail':
        return <Mail className="w-4 h-4" />
      case 'phone':
        return <Phone className="w-4 h-4" />
      case 'calendar':
        return <Calendar className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {buttons.map((button, index) => (
        <motion.a
          key={index}
          href={button.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`silicone-button prismatic-edge liquid-glass-highlight inline-flex items-center gap-2 ${
            button.variant === 'primary' 
              ? 'bg-[var(--zenA)]/20 border-[var(--zenA)]/30 text-[var(--zenA)]' 
              : ''
          }`}
        >
          {button.icon && getIcon(typeof button.icon === 'string' ? button.icon : undefined)}
          {typeof button.icon !== 'string' && button.icon}
          <span>{button.label}</span>
        </motion.a>
      ))}
    </div>
  )
}