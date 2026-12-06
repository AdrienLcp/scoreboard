import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import '@/presentation/components/message-page.sass'
import './wall-pairing-page-skeleton.sass'

/** The pairing page while it loads: its heading, the line under it and the two ways to pair. */
export const WallPairingPageSkeleton: React.FC = () => (
  <PageSkeleton className='message-page'>
    <div className='message-page-body'>
      <BrandMark />
      <Bone className='wall-pairing-skeleton-title' />
      <Bone className='wall-pairing-skeleton-detail' />
      <Bone className='wall-pairing-skeleton-way' />
      <Bone className='wall-pairing-skeleton-way' />
    </div>
  </PageSkeleton>
)
