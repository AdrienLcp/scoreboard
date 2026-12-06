import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import './spectator-page.sass'
import './spectator-page-skeleton.sass'

/** The day's programme before it arrives: the event's heading, the player search, the tabs and the first match cards. */
export const SpectatorPageSkeleton: React.FC = () => (
  <PageSkeleton className='spectator-page'>
    <header className='spectator-top'>
      <BrandMark />
      <Bone className='spectator-skeleton-status' />
    </header>
    <div className='spectator-event'>
      <Bone className='spectator-skeleton-title' />
      <Bone className='spectator-skeleton-date' />
    </div>
    <Bone className='spectator-skeleton-follow' />
    <div className='spectator-tab-bar'>
      <Bone className='spectator-skeleton-tabs' />
    </div>
    <Bone className='spectator-skeleton-card' />
    <Bone className='spectator-skeleton-card' />
    <Bone className='spectator-skeleton-card' />
  </PageSkeleton>
)
