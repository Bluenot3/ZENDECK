# ZEN AI Co. — September 2025 Liquid-Glass Deck

A premium, embed-friendly web presentation for ZEN AI Co. featuring liquid-glass neumorphic design, cinematic animations, and responsive layout.

## 🎨 Design System

### Aesthetic (Liquid-Glass Neumorphism)
- **Surfaces**: Frosted glass panels with backdrop-filter blur, soft inner borders, subtle grain, prismatic edge highlights
- **Controls**: Silicone buttons with pill shape, inner shadow, micro-press physics, spring back animations
- **Motion**: Micro animations (120-200ms), medium transitions (350-550ms), narrative animations (800-1200ms)
- **Typography**: Inter Tight for display, Inter/SF Pro for text
- **Icons**: Lucide React icons
- **Color Tokens**:
  - `--zen-bg`: hsl(235, 15%, 10%)
  - `--zen-surface`: hsl(235, 22%, 14%)
  - `--zen-muted`: hsl(235, 12%, 22%)
  - `--zen-text`: hsl(220, 20%, 96%)
  - `--zenA`: hsl(200, 90%, 56%)
  - `--zenB`: hsl(265, 85%, 62%)
  - `--zenC`: hsl(175, 88%, 52%)
  - `--zen-radius`: 28px

## 📱 Features

### Layout & Behavior
- **11 Slides**: Complete presentation with horizontal pager navigation
- **Touch & Keyboard Support**: Swipe gestures and arrow key navigation
- **Auto-cycle**: 8-second intervals with pause on hover/focus
- **Progress Indicators**: Dot rail with slide titles and progress bar
- **Embed-friendly**: Optimized for iframe embedding with responsive design
- **SEO-aware**: Semantic HTML and proper heading structure

### Interactions
- **Hover Effects**: Ambient highlight sweep with prismatic edges
- **Keyboard Navigation**: ←/→ for navigation, Home/End for jump, P for pause/play, . for next
- **Touch Support**: 44px hit targets with swipe gestures
- **Accessibility**: WCAG AA contrast, reduced motion support, focus management

## 🏗️ Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Main presentation entry point
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles with design tokens
├── components/
│   ├── zen/                    # ZEN presentation components
│   │   ├── AppShell.tsx        # Top navigation and controls
│   │   ├── SlidePager.tsx      # Slide navigation with gestures
│   │   ├── ProgressRail.tsx    # Dot navigation with tooltips
│   │   ├── ProgressBar.tsx     # Auto-cycle progress indicator
│   │   ├── ReducedMotionProvider.tsx  # Accessibility helper
│   │   ├── FocusRing.tsx       # Accessibility focus management
│   │   ├── StatCard.tsx        # Statistics display card
│   │   ├── DeltaBadge.tsx      # Animated change indicator
│   │   ├── PartnerCard.tsx     # Partner organization card
│   │   ├── CourseCard.tsx      # Course program card
│   │   ├── TimelineStrip.tsx   # Progress timeline
│   │   ├── TechStackRow.tsx    # Technology stack display
│   │   ├── BadgeLegend.tsx     # Category legend
│   │   └── CTAButtons.tsx      # Call-to-action buttons
│   │   └── slides/             # Individual slide components
│   │       ├── index.ts        # Slide exports
│   │       ├── HeroSlide.tsx   # Hero/Overview slide
│   │       ├── AILiteracySlide.tsx  # AI Literacy Programs
│   │       ├── BusinessSolutionsSlide1.tsx  # Business Solutions Pt 1
│   │       ├── BusinessSolutionsSlide2.tsx  # Business Solutions Pt 2
│   │       ├── PioneerProgramSlide.tsx      # Pioneer Program
│   │       ├── DeliverySafetySlide.tsx     # Delivery & Safety
│   │       ├── PartnersSlide.tsx            # Strategic Partners
│   │       ├── CredentialingSlide.tsx       # Credentialing & Blockchain
│   │       ├── ResultsSlide.tsx            # Results & Status
│   │       ├── CourseProgramsSlide.tsx      # Course Programs
│   │       └── ContactSlide.tsx            # Contact slide
│   └── ui/                     # shadcn/ui components
├── data/
│   └── zen-slides.tsx          # Slide data and configuration
└── hooks/                      # Custom React hooks
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development
```bash
# Run linting
npm run lint

# Database operations (if needed)
npm run db:push
npm run db:generate
```

## 🎯 Slide Structure

1. **Hero / Overview** — Program introduction with key statistics
2. **AI Literacy Programs** — Expanded age range and geographic reach
3. **Business Solutions (Part 1)** — First 8 AI services
4. **Business Solutions (Part 2)** — Remaining 4 advanced services
5. **ZEN AI Pioneer Program (2025)** — Program evolution and verification
6. **Delivery & Safety Infrastructure** — Technology stack and security
7. **Strategic Partners** — Compact categorized partner grid
8. **Credentialing & Blockchain** — Digital credentials and SBTs
9. **Impressive Results & Current Status** — Metrics and achievements
10. **Course Programs (NEW)** — Three program options with comparison
11. **Contact** — Links and contact information

## 🔧 Technical Details

### Technologies Used
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with custom design tokens
- **Components**: shadcn/ui component library
- **Animations**: Framer Motion with reduced motion support
- **Icons**: Lucide React
- **State Management**: React hooks (useState, useEffect, useCallback)

### Key Features
- **Responsive Design**: Mobile-first approach with breakpoints at 360px, 768px, 1024px, 1440px
- **Accessibility**: WCAG AA compliance, keyboard navigation, screen reader support
- **Performance**: Code splitting, lazy loading, optimized animations
- **Embed Support**: Clean iframe rendering, no overflow issues
- **Animation System**: Respects `prefers-reduced-motion` setting

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Embed Instructions

### Basic iframe
```html
<iframe 
  src="https://your-domain.com"
  width="100%"
  height="600px"
  frameborder="0"
  allowfullscreen
  style="border-radius: 28px; overflow: hidden;"
></iframe>
```

### Responsive iframe
```html
<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">
  <iframe 
    src="https://your-domain.com"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none; border-radius: 28px;"
    allowfullscreen
  ></iframe>
</div>
```

## 🎨 Customization

### Color Themes
Edit the CSS variables in `src/app/globals.css`:
```css
:root {
  --zen-bg: hsl(235, 15%, 10%);
  --zen-surface: hsl(235, 22%, 14%);
  /* ... other color tokens */
}
```

### Animation Timing
Adjust animation durations in component files:
```typescript
transition={{ duration: 0.8 }} // For narrative animations
transition={{ duration: 0.4 }} // For medium transitions
transition={{ duration: 0.15 }} // For micro interactions
```

### Content Updates
Edit slide content in `src/components/zen/slides/` directory or update slide data in `src/data/zen-slides.tsx`.

## 🔍 Accessibility

### Features Implemented
- **Keyboard Navigation**: Full keyboard support with arrow keys, Home, End, P, .
- **Focus Management**: Visible focus indicators and logical tab order
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Reduced Motion**: Respects user's motion preferences
- **Color Contrast**: WCAG AA compliant color combinations
- **Touch Targets**: 44px minimum touch targets

### Testing
- Test with screen readers (NVDA, VoiceOver, JAWS)
- Verify keyboard navigation flow
- Test with reduced motion preferences
- Check color contrast with accessibility tools
- Test on mobile devices and touch screens

## 📊 Performance

### Optimizations
- **Code Splitting**: Components and slides are code-split
- **Lazy Loading**: Images and heavy assets are lazy-loaded
- **Animation Optimization**: Hardware-accelerated transforms
- **Bundle Size**: Optimized imports and tree-shaking
- **Caching**: Efficient caching strategies

### Metrics Target
- Lighthouse score ≥95 on Performance
- Lighthouse score ≥95 on Accessibility
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Cumulative Layout Shift < 0.1

## 🤝 Contributing

1. Follow the established code patterns
2. Maintain accessibility standards
3. Test across different screen sizes
4. Verify reduced motion compatibility
5. Update documentation as needed

## 📄 License

This project is proprietary and confidential.

---

**Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Framer Motion**