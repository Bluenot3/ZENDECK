'use client'

import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useReducedMotion } from './ReducedMotionProvider'

interface AppShellProps {
  currentSlide: number
  totalSlides: number
  onPrev: () => void
  onNext: () => void
  onTogglePlay: () => void
  isPlaying: boolean
}

export function AppShell({
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onTogglePlay,
  isPlaying
}: AppShellProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-2">
      <div className="liquid-glass subtle-grain max-w-7xl mx-auto">
        <div className="flex items-center justify-between p-2">
          {/* Logo and Title */}
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-1"
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[var(--zenA)] to-[var(--zenB)] flex items-center justify-center">
                <span className="text-white font-bold text-xs">Z</span>
              </div>
              <span className="text-sm font-semibold bg-gradient-to-r from-[var(--zenA)] to-[var(--zenB)] bg-clip-text text-transparent">
                ZEN AI Co.
              </span>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xs text-[var(--zen-text)]/70"
            >
              Sept 2025
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="silicone-button prismatic-edge liquid-glass-highlight px-2 py-1 text-xs"
              onClick={onPrev}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-3 h-3" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="silicone-button prismatic-edge liquid-glass-highlight px-2 py-1 text-xs"
              onClick={onTogglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="silicone-button prismatic-edge liquid-glass-highlight px-2 py-1 text-xs"
              onClick={onNext}
              aria-label="Next slide"
            >
              <ChevronRight className="w-3 h-3" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-xs text-[var(--zen-text)]/70 ml-2"
            >
              {currentSlide + 1}/{totalSlides}
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  )
}