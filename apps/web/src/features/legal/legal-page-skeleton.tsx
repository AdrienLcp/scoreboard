import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import './legal-page.sass'
import './legal-page-skeleton.sass'

const SECTIONS = ['editor', 'host', 'kept'] as const

/** The legal page while it loads: its title and introduction, then sections cut by hairlines. */
export const LegalPageSkeleton: React.FC = () => (
  <PageSkeleton className='legal-page'>
    <header className='legal-bar'>
      <span className='legal-home'>
        <BrandMark />
      </span>
    </header>
    <div className='legal-document'>
      <Bone className='legal-skeleton-title' />
      <div className='legal-intro legal-skeleton-lines'>
        <Bone className='legal-skeleton-line' />
        <Bone className='legal-skeleton-line legal-skeleton-short' />
      </div>
      {SECTIONS.map((section) => (
        <div className='legal-section' key={section}>
          <Bone className='legal-skeleton-heading' />
          <Bone className='legal-skeleton-line' />
          <Bone className='legal-skeleton-line' />
          <Bone className='legal-skeleton-line legal-skeleton-short' />
        </div>
      ))}
    </div>
  </PageSkeleton>
)
