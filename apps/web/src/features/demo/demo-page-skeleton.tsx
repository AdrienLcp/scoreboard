import type React from 'react'

import { DisplayBones } from '@/features/display/display-page-skeleton'
import { BrandMark } from '@/presentation/components/brand-mark'
import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import './demo-page.sass'
import './demo-page-skeleton.sass'

/** The demo while it loads: its bar, which already says what it is, over the wall's blocks. */
export const DemoPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton className='demo-page'>
      <header className='demo-bar'>
        <span className='demo-home'>
          <BrandMark />
        </span>
        <p className='demo-what'>
          <span className='demo-live' />
          {translate('demo.what')}
        </p>
        <div className='demo-actions'>
          <Bone className='demo-skeleton-action' />
          <Bone className='demo-skeleton-action' />
        </div>
      </header>
      <div className='display-page demo-wall'>
        <DisplayBones />
      </div>
    </PageSkeleton>
  )
}
