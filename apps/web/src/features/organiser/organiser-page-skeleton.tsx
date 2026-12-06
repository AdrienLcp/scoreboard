import type React from 'react'

import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import './console-step-bar.sass'
import './organiser-page.sass'
import './organiser-page-skeleton.sass'

/** The console before its event arrives: the bar with its way back and its links, the three steps, and the step's panel. */
export const OrganiserPageSkeleton: React.FC = () => (
  <PageSkeleton className='organiser-page'>
    <header className='organiser-bar'>
      <Bone className='organiser-skeleton-control' />
      <div className='organiser-title'>
        <Bone className='organiser-skeleton-title' />
        <Bone className='organiser-skeleton-format' />
      </div>
      <div className='organiser-skeleton-links'>
        <Bone className='organiser-skeleton-control' />
        <Bone className='organiser-skeleton-control' />
      </div>
    </header>
    <div className='step-bar'>
      <Bone className='organiser-skeleton-step' />
      <Bone className='organiser-skeleton-step' />
      <Bone className='organiser-skeleton-step' />
    </div>
    <Bone className='organiser-skeleton-panel' />
  </PageSkeleton>
)
