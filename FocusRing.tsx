'use client'

import { forwardRef } from 'react'

interface FocusRingProps {
  children: React.ReactNode
  className?: string
}

export const FocusRing = forwardRef<HTMLDivElement, FocusRingProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`focus:outline-none focus:ring-2 focus:ring-[var(--zenA)] focus:ring-offset-2 focus:ring-offset-[var(--zen-bg)] rounded-[var(--zen-radius)] ${className}`}
        {...props}
      >
        {children}
      </div>
    )
  }
)

FocusRing.displayName = 'FocusRing'