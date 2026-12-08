import type React from 'react'

import {
  LoadingWords,
  PageSkeleton
} from '@/presentation/components/page-skeleton'

import './umpire-page.sass'

/** The console before its table answers: the table decides what stands — a match to count, the next one to start, or none yet — so the wait is said in words. */
export const UmpirePageSkeleton: React.FC = () => (
  <PageSkeleton className='umpire-console' saysWords>
    <LoadingWords />
  </PageSkeleton>
)
