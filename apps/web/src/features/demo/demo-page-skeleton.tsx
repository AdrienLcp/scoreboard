import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import {
  IconSlot,
  LoadingWords,
  PageSkeleton,
  Press
} from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import '@/features/display/display-page.sass'
import './demo-page.sass'

/** The demo while it loads: its bar, which already says what it is, and its two presses; the wall, drawn from the day the demo's code brings, is the wait in words. */
export const DemoPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton className='demo-page' saysWords>
      <header className='demo-bar'>
        <span className='demo-home'>
          <BrandMark />
        </span>
        <p className='demo-what'>
          <span className='demo-live' />
          {translate('demo.what')}
        </p>
        <div className='demo-actions'>
          <Press variant='quiet'>
            <IconSlot />
            {translate('home.guide')}
          </Press>
          <Press variant='primary'>
            {translate('demo.create')}
            <IconSlot />
          </Press>
        </div>
      </header>
      <div className='display-page demo-wall' data-wall>
        <LoadingWords />
      </div>
    </PageSkeleton>
  )
}
