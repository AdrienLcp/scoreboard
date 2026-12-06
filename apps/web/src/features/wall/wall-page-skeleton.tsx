import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import '@/presentation/components/code-and-qr.sass'
import './wall-page.sass'
import './wall-page-skeleton.sass'

/** The TV's waiting screen before its code is drawn: its title, already known, over the code and the QR code's blocks. */
export const WallPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton className='wall-page'>
      <header className='wall-header'>
        <BrandMark />
        <Bone className='wall-skeleton-leave' />
      </header>
      <div className='wall-body'>
        <h1>{translate('wall.title')}</h1>
        <div className='code-and-qr'>
          <div className='code-and-qr-body'>
            <div className='code-and-qr-code'>
              <Bone className='wall-skeleton-hint' />
              <Bone className='wall-skeleton-code' />
            </div>
            <div className='code-and-qr-square'>
              <Bone className='wall-skeleton-qr' />
              <Bone className='wall-skeleton-hint' />
            </div>
          </div>
        </div>
      </div>
    </PageSkeleton>
  )
}
