import type React from 'react'

import { isClubCodeStored } from '@/infrastructure/storage/club-code-storage'
import { BrandMark } from '@/presentation/components/brand-mark'
import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import './home-page.sass'
import './home-page-skeleton.sass'

/**
 * Home's two columns as blocks, laid inside `.home-layout`: the lead's
 * heading, the demo a first visit opens on, its lines and its form, and the
 * side column's sections.
 */
export const HomeLayoutBones: React.FC = () => (
  <>
    <div className='home-lead'>
      <Bone className='home-skeleton-hero' />
      {isClubCodeStored() ? null : <Bone className='home-skeleton-demo' />}
      <Bone className='home-skeleton-summary' />
      <Bone className='home-skeleton-summary home-skeleton-short' />
      <Bone className='home-skeleton-form' />
    </div>
    <div className='home-side'>
      <Bone className='home-skeleton-block' />
      <Bone className='home-skeleton-block' />
      <Bone className='home-skeleton-block home-skeleton-short' />
    </div>
  </>
)

/** Home while its code loads: the bar and both columns. */
export const HomePageSkeleton: React.FC = () => (
  <PageSkeleton className='home-page'>
    <header className='home-bar'>
      <div className='home-bar-in'>
        <BrandMark />
        <div className='home-bar-actions'>
          <Bone className='home-skeleton-action' />
          <Bone className='home-skeleton-action' />
        </div>
      </div>
    </header>
    <div className='home-layout'>
      <HomeLayoutBones />
    </div>
  </PageSkeleton>
)
