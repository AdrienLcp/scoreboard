import type React from 'react'
import { matchPath } from 'react-router'

import { ClubPageSkeleton } from '@/features/club/club-page-skeleton'
import { DemoPageSkeleton } from '@/features/demo/demo-page-skeleton'
import { DisplayPageSkeleton } from '@/features/display/display-page-skeleton'
import { GuidePageSkeleton } from '@/features/guide/guide-page-skeleton'
import { HomePageSkeleton } from '@/features/home/home-page-skeleton'
import { LegalPageSkeleton } from '@/features/legal/legal-page-skeleton'
import { OrganiserPageSkeleton } from '@/features/organiser/organiser-page-skeleton'
import { SpectatorPageSkeleton } from '@/features/spectator/spectator-page-skeleton'
import { UmpireEntryPageSkeleton } from '@/features/umpire/umpire-entry-page-skeleton'
import { UmpirePageSkeleton } from '@/features/umpire/umpire-page-skeleton'
import { WallPageSkeleton } from '@/features/wall/wall-page-skeleton'
import { WallPairingPageSkeleton } from '@/features/wall/wall-pairing-page-skeleton'

import { paths } from './navigation'

export type RoutedPath = (typeof paths)[keyof typeof paths]

/** What a page draws while its code loads: its own skeleton, fading in after a beat. */
export const skeletonFor = {
  [paths.club]: ClubPageSkeleton,
  [paths.demo]: DemoPageSkeleton,
  [paths.display]: DisplayPageSkeleton,
  [paths.displayOf]: DisplayPageSkeleton,
  [paths.guide]: GuidePageSkeleton,
  [paths.home]: HomePageSkeleton,
  [paths.legal]: LegalPageSkeleton,
  [paths.organiser]: OrganiserPageSkeleton,
  [paths.spectator]: SpectatorPageSkeleton,
  [paths.umpire]: UmpirePageSkeleton,
  [paths.umpireEntry]: UmpireEntryPageSkeleton,
  [paths.wall]: WallPageSkeleton,
  [paths.wallPairing]: WallPairingPageSkeleton
} satisfies Record<RoutedPath, React.FC>

/** The route a pathname opens, so two addresses of one page swap nothing; `null` for one no route names. */
export const pageAt = (pathname: string): RoutedPath | null =>
  Object.values(paths).find(
    (candidate) => matchPath(candidate, pathname) !== null
  ) ?? null

/** The skeleton of the page a pathname leads to, or `null` for one no route names. */
export const skeletonAt = (pathname: string): React.FC | null => {
  const path = pageAt(pathname)

  return path === null ? null : skeletonFor[path]
}
