import type React from 'react'

import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import './umpire-page.sass'
import './umpire-page-skeleton.sass'

/** The console before its table answers: the table's heading, the two point targets, undo, and the side column on a laptop. */
export const UmpirePageSkeleton: React.FC = () => (
  <PageSkeleton className='umpire-console'>
    <header className='umpire-header'>
      <div className='umpire-identity'>
        <Bone className='umpire-skeleton-number' />
        <div className='umpire-skeleton-titles'>
          <Bone className='umpire-skeleton-title' />
          <Bone className='umpire-skeleton-subtitle' />
        </div>
      </div>
      <Bone className='umpire-skeleton-badge' />
    </header>
    <div className='umpire-main'>
      <div className='umpire-play'>
        <div className='umpire-games'>
          <Bone className='umpire-skeleton-chip' />
        </div>
        <div className='umpire-call' />
        <div className='umpire-targets'>
          <Bone className='umpire-skeleton-target' />
          <Bone className='umpire-skeleton-target' />
        </div>
        <Bone className='umpire-skeleton-undo' />
      </div>
      <aside className='umpire-aside'>
        <div className='umpire-card umpire-log'>
          <Bone className='umpire-skeleton-label' />
          <Bone className='umpire-skeleton-line' />
          <Bone className='umpire-skeleton-line' />
          <Bone className='umpire-skeleton-line' />
        </div>
        <div className='umpire-card umpire-keys'>
          <Bone className='umpire-skeleton-label' />
          <Bone className='umpire-skeleton-line' />
        </div>
      </aside>
    </div>
  </PageSkeleton>
)
