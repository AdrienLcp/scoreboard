import type React from 'react'

import {
  LoadingWords,
  PageSkeleton
} from '@/presentation/components/page-skeleton'

import './display-page.sass'

/** The big screen before its event arrives: the event decides everything on it — whose name heads it, how many tables, or the wait before the first match — so the wait is said in words. */
export const DisplayPageSkeleton: React.FC = () => (
  <PageSkeleton className='display-page' saysWords>
    <LoadingWords />
  </PageSkeleton>
)
