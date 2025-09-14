'use client'

import { useState } from 'react'
import { motion, AnimatePresence, PanInfo } from 'framer-motion'
import { useReducedMotion } from './ReducedMotionProvider'
import { SlideData } from '@/data/zen-slides.tsx'

interface SlidePagerProps {
  slides: SlideData[]
  currentSlide: number
  onSlideChange: (index: number) => void
  direction: number
}

export function SlidePager({ slides, currentSlide, onSlideChange, direction }: SlidePagerProps) {
  const prefersReducedMotion = useReducedMotion()

  const handleDragEnd = (event: any, { offset, velocity }: PanInfo) => {
    const swipeThreshold = 50

    if (offset.x > swipeThreshold || velocity.x > 500) {
      // Swipe right - previous slide
      onSlideChange((currentSlide - 1 + slides.length) % slides.length)
    } else if (offset.x < -swipeThreshold || velocity.x < -500) {
      // Swipe left - next slide
      onSlideChange((currentSlide + 1) % slides.length)
    }
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence 
        initial={false} 
        custom={direction}
        mode="wait"
      >
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={prefersReducedMotion ? {} : slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: prefersReducedMotion ? 0 : 0.2 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={handleDragEnd}
          className="absolute inset-0 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-6xl mx-auto h-full flex items-center justify-center">
            {slides[currentSlide].component}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}