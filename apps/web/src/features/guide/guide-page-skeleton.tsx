import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import './guide-page.sass'
import './guide-page-skeleton.sass'

const STEPS = ['club', 'day', 'screen', 'umpires'] as const

/** The guide while its page loads: its title, already known, over the lead and the four steps' blocks. */
export const GuidePageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton className='guide-page'>
      <header className='guide-bar'>
        <span className='guide-home'>
          <BrandMark />
        </span>
      </header>
      <div className='guide-document'>
        <h1 className='guide-title'>{translate('guide.title')}</h1>
        <div className='guide-lead guide-skeleton-lines'>
          <Bone className='guide-skeleton-line' />
          <Bone className='guide-skeleton-line guide-skeleton-short' />
        </div>
        <div className='guide-steps'>
          {STEPS.map((step) => (
            <div className='guide-step' key={step}>
              <Bone className='guide-skeleton-figure' />
              <div className='guide-step-body'>
                <Bone className='guide-skeleton-heading' />
                <Bone className='guide-skeleton-line' />
                <Bone className='guide-skeleton-line' />
                <Bone className='guide-skeleton-line guide-skeleton-short' />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageSkeleton>
  )
}
