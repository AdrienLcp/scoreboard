import type React from 'react'

import {
  LoadingWords,
  PageSkeleton
} from '@/presentation/components/page-skeleton'

import './organiser-page.sass'

/** The console before its event arrives: the event decides what stands — the code's form on a device without it, or the step the day is at — so the wait is said in words. */
export const OrganiserPageSkeleton: React.FC = () => (
  <PageSkeleton className='organiser-page' saysWords>
    <LoadingWords />
  </PageSkeleton>
)
