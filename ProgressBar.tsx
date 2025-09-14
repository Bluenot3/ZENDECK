'use client'

import { motion, useAnimation } from 'framer-motion'
import { useEffect } from 'react'

interface ProgressBarProps {
  currentSlide: number
  totalSlides: number
  isPlaying: boolean
}

export function ProgressBar({ currentSlide, totalSlides, isPlaying }: ProgressBarProps) {
  const controls = useAnimation()

  useEffect(() => {
    if (isPlaying) {
      controls.start({
        width: "100%",
        transition: { duration: 8, ease: "linear" }
      })
    } else {
      controls.stop()
    }
  }, [isPlaying, currentSlide, controls])

  useEffect(() => {
    // Reset animation when slide changes
    controls.set({ width: "0%" })
    if (isPlaying) {
      controls.start({
        width: "100%",
        transition: { duration: 8, ease: "linear" }
      })
    }
  }, [currentSlide, isPlaying, controls])

  return (
    <div className="fixed top-14 left-0 right-0 z-40 h-0.5 bg-[var(--zen-muted)]/30">
      <motion.div
        className="h-full bg-gradient-to-r from-[var(--zenA)] via-[var(--zenB)] to-[var(--zenC)]"
        initial={{ width: "0%" }}
        animate={controls}
      />
    </div>
  )
}