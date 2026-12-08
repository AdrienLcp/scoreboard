import type React from 'react'

import {
  LoadingWords,
  PageSkeleton
} from '@/presentation/components/page-skeleton'

import './club-page.sass'

/**
 * The club's page while its code loads: its bar, then the wait in words. What
 * stands under the bar — the welcome of a device with no club, or the club
 * its record draws — and every word of it come with the page's code.
 */
export const ClubPageSkeleton: React.FC = () => (
  <PageSkeleton className='club-page' saysWords>
    <header className='club-bar' />
    <LoadingWords />
  </PageSkeleton>
)
