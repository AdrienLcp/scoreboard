import type React from 'react'

import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import './club-page.sass'
import './club-page-skeleton.sass'

/** The club's heading — its logo, its name, the way to share it — and its sections, as blocks laid inside `.club-body`. */
export const ClubBodyBones: React.FC = () => (
  <>
    <div className='club-head'>
      <div className='club-skeleton-identity'>
        <Bone className='club-skeleton-logo' />
        <Bone className='club-skeleton-title' />
      </div>
      <Bone className='club-skeleton-share' />
    </div>
    <div className='club-section'>
      <Bone className='club-skeleton-panel' />
      <Bone className='club-skeleton-panel' />
    </div>
    <Bone className='club-skeleton-panel' />
  </>
)

/** The club's page while its code loads: the way back, then the club's blocks. */
export const ClubPageSkeleton: React.FC = () => (
  <PageSkeleton className='club-page'>
    <header className='club-bar'>
      <Bone className='club-skeleton-back' />
    </header>
    <div className='club-body'>
      <ClubBodyBones />
    </div>
  </PageSkeleton>
)
