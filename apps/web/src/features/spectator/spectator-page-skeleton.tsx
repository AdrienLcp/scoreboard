import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import {
  LoadingWords,
  PageSkeleton
} from '@/presentation/components/page-skeleton'

import './spectator-page.sass'

/** The day's programme before it arrives: the mark heading it, then the wait in words, since the event decides its title, its tabs and whether a match is on yet. */
export const SpectatorPageSkeleton: React.FC = () => (
  <PageSkeleton className='spectator-page' saysWords>
    <header className='spectator-top'>
      <BrandMark />
    </header>
    <LoadingWords />
  </PageSkeleton>
)
