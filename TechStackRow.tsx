'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface TechItem {
  name: string
  description: string
  icon?: React.ReactNode
  category?: string
}

interface TechStackRowProps {
  items: TechItem[]
  className?: string
}

export function TechStackRow({ items, className = '' }: TechStackRowProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {items.map((item, index) => (
        <TooltipProvider key={index}>
          <Tooltip>
            <TooltipTrigger asChild>
              <motion.div
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="liquid-glass subtle-grain prismatic-edge liquid-glass-highlight px-4 py-2 rounded-full cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {item.icon && (
                    <div className="w-4 h-4">
                      {item.icon}
                    </div>
                  )}
                  <span className="text-sm font-medium text-[var(--zen-text)]">
                    {item.name}
                  </span>
                  {item.category && (
                    <Badge variant="outline" className="text-xs border-[var(--zen-glass-border)]">
                      {item.category}
                    </Badge>
                  )}
                </div>
              </motion.div>
            </TooltipTrigger>
            <TooltipContent side="top" className="liquid-glass border-[var(--zen-glass-border)] max-w-xs">
              <p className="text-sm">{item.description}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ))}
    </div>
  )
}