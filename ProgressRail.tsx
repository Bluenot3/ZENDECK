'use client'

import { motion } from 'framer-motion'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { SlideData } from '@/data/zen-slides.tsx'

interface ProgressRailProps {
  slides: SlideData[]
  currentSlide: number
  onSlideChange: (index: number) => void
}

export function ProgressRail({ slides, currentSlide, onSlideChange }: ProgressRailProps) {
  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40">
      <div className="liquid-glass subtle-grain px-3 py-2">
        <div className="flex items-center gap-1">
          {slides.map((slide, index) => (
            <TooltipProvider key={slide.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentSlide 
                        ? 'bg-[var(--zenA)] scale-125' 
                        : 'bg-[var(--zen-text)]/30 hover:bg-[var(--zen-text)]/50'
                    }`}
                    onClick={() => onSlideChange(index)}
                    aria-label={`Go to ${slide.title}`}
                  />
                </TooltipTrigger>
                <TooltipContent side="top" className="liquid-glass border-[var(--zen-glass-border)] text-xs">
                  <p>{slide.title}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
      </div>
    </div>
  )
}