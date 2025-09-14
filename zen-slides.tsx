import { ReactNode } from 'react'
import { 
  HeroSlide, 
  AILiteracySlide, 
  BusinessSolutionsSlide1, 
  BusinessSolutionsSlide2, 
  PioneerProgramSlide, 
  DeliverySafetySlide, 
  PartnersSlide, 
  CredentialingSlide, 
  ResultsSlide, 
  CourseProgramsSlide, 
  ContactSlide 
} from '@/components/zen/slides'

export interface SlideData {
  id: string
  title: string
  component: ReactNode
}

export const slides: SlideData[] = [
  {
    id: 'hero',
    title: 'Hero / Overview',
    component: <HeroSlide />
  },
  {
    id: 'ai-literacy',
    title: 'AI Literacy Programs',
    component: <AILiteracySlide />
  },
  {
    id: 'business-solutions-1',
    title: 'Business Solutions (Part 1)',
    component: <BusinessSolutionsSlide1 />
  },
  {
    id: 'business-solutions-2',
    title: 'Business Solutions (Part 2)',
    component: <BusinessSolutionsSlide2 />
  },
  {
    id: 'pioneer-program',
    title: 'ZEN AI Pioneer Program (2025)',
    component: <PioneerProgramSlide />
  },
  {
    id: 'delivery-safety',
    title: 'Delivery & Safety Infrastructure',
    component: <DeliverySafetySlide />
  },
  {
    id: 'partners',
    title: 'Strategic Partners',
    component: <PartnersSlide />
  },
  {
    id: 'credentialing',
    title: 'Credentialing & Blockchain',
    component: <CredentialingSlide />
  },
  {
    id: 'results',
    title: 'Impressive Results & Current Status',
    component: <ResultsSlide />
  },
  {
    id: 'course-programs',
    title: 'Course Programs (NEW)',
    component: <CourseProgramsSlide />
  },
  {
    id: 'contact',
    title: 'Contact',
    component: <ContactSlide />
  }
]