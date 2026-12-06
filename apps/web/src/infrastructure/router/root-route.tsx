import { AriaRouterProvider, NavigationStage } from '@adrienlcp/react-router'
import type React from 'react'
import { Outlet, ScrollRestoration } from 'react-router'

import { HasWaited } from '@/presentation/components/page-skeleton'
import { SiteFooter } from '@/presentation/components/site-footer'

import { pageAt, skeletonAt } from './route-skeletons'

/** The skeleton of the page a slow navigation leads to, standing at once: the stage already waited its beat. */
const skeletonOf = ({ pathname }: { pathname: string }): React.ReactNode => {
  const Skeleton = skeletonAt(pathname)

  return Skeleton === null ? null : (
    <HasWaited>
      <Skeleton />
    </HasWaited>
  )
}

export const RootRoute: React.FC = () => (
  <AriaRouterProvider>
    <NavigationStage pageOf={pageAt} skeletonOf={skeletonOf}>
      <Outlet />
    </NavigationStage>
    <SiteFooter />
    <ScrollRestoration />
  </AriaRouterProvider>
)
