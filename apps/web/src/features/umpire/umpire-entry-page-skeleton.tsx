import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import './umpire-entry-page.sass'
import './umpire-entry-page-skeleton.sass'

/** The table code's form while it loads: its heading, the hint, the wide code field and the press that opens the match, drawn disabled. */
export const UmpireEntryPageSkeleton: React.FC = () => (
  <PageSkeleton className='umpire-entry'>
    <div className='umpire-entry-form'>
      <BrandMark />
      <Bone className='umpire-entry-skeleton-title' />
      <Bone className='umpire-entry-skeleton-hint' />
      <Bone className='umpire-entry-skeleton-field' />
      <Bone className='umpire-entry-skeleton-press' />
    </div>
  </PageSkeleton>
)
