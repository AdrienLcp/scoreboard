import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import {
  LoadingWords,
  PageSkeleton
} from '@/presentation/components/page-skeleton'

import './legal-page.sass'

/** The legal page while it loads: its bar, then the wait in words where the text will stand. Its words ride in its own chunk, kept out of every page's first load by the script budget, so no line of it is known yet. */
export const LegalPageSkeleton: React.FC = () => (
  <PageSkeleton className='legal-page' saysWords>
    <header className='legal-bar'>
      <span className='legal-home'>
        <BrandMark />
      </span>
    </header>
    <div className='legal-document'>
      <LoadingWords />
    </div>
  </PageSkeleton>
)
