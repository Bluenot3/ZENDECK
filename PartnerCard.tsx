'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface PartnerCardProps {
  name: string
  category: 'anchor' | 'expansion' | 'technology'
  description?: string
  className?: string
}

export function PartnerCard({ name, category, description, className = '' }: PartnerCardProps) {
  const categoryConfig = {
    anchor: {
      label: 'Anchor',
      color: 'bg-blue-500/20 text-blue-300 border-blue-500/30'
    },
    expansion: {
      label: 'Expansion',
      color: 'bg-green-500/20 text-green-300 border-green-500/30'
    },
    technology: {
      label: 'Technology',
      color: 'bg-purple-500/20 text-purple-300 border-purple-500/30'
    }
  }

  const config = categoryConfig[category]

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            className={`liquid-glass subtle-grain prismatic-edge liquid-glass-highlight p-4 h-full flex flex-col ${className}`}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-[var(--zen-text)] text-sm leading-tight line-clamp-2">
                {name}
              </h3>
            </div>
            <div className="mt-auto">
              <Badge 
                variant="outline" 
                className={`text-xs ${config.color} liquid-glass`}
              >
                {config.label}
              </Badge>
            </div>
          </motion.div>
        </TooltipTrigger>
        {description && (
          <TooltipContent side="top" className="liquid-glass border-[var(--zen-glass-border)] max-w-xs">
            <p className="text-sm">{description}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  )
}