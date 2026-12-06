import type React from 'react'

import { Bone, PageSkeleton } from '@/presentation/components/page-skeleton'

import './display-header.sass'
import './display-page.sass'
import './display-page-skeleton.sass'

/** The big screen's heading and clock, its tables' tiles and the column beside them, as blocks: the display's skeleton, and the demo's wall. */
export const DisplayBones: React.FC = () => (
  <>
    <header className='display-header'>
      <div className='display-owner'>
        <Bone className='display-skeleton-owner' />
      </div>
      <Bone className='display-skeleton-clock' />
    </header>
    <div className='display-skeleton-board'>
      <div className='display-skeleton-tiles'>
        <Bone className='display-skeleton-tile' />
        <Bone className='display-skeleton-tile' />
        <Bone className='display-skeleton-tile' />
        <Bone className='display-skeleton-tile' />
      </div>
      <Bone className='display-skeleton-column' />
    </div>
  </>
)

/** The big screen before its event arrives. */
export const DisplayPageSkeleton: React.FC = () => (
  <PageSkeleton className='display-page'>
    <DisplayBones />
  </PageSkeleton>
)
