import type React from 'react'
import {
  type NavigateOptions,
  Outlet,
  ScrollRestoration,
  useHref,
  useNavigate,
  useNavigation
} from 'react-router'

import { useIsWaitingPastABeat } from '@/presentation/components/page-skeleton'
import { RouterProvider } from '@/presentation/components/router-provider'
import { SiteFooter } from '@/presentation/components/site-footer'

import { skeletonAt } from './route-skeletons'

declare module 'react-aria-components' {
  interface RouterConfig {
    routerOptions: NavigateOptions
  }
}

const ABSOLUTE_URL = /^[a-z][a-z\d+.-]*:/i

const useRouterHref = (href: string): string => {
  const routeHref = useHref(href)

  return ABSOLUTE_URL.test(href) ? href : routeHref
}

/** Handed to `RouterProvider` from module scope: the React Compiler skips a component that passes a hook as a value. */
const hrefResolution = { useHref: useRouterHref }

/** A navigation superseded by the next one rejects with `AbortError`: expected, not a failure. */
const ignoreSupersededNavigation = (error: unknown): void => {
  if (error instanceof Error && error.name === 'AbortError') {
    return
  }

  throw error
}

/** The page, or once a navigation has outlasted its beat, the skeleton of the page it leads to. */
const RoutedPage: React.FC = () => {
  const { location } = useNavigation()
  const isPastABeat = useIsWaitingPastABeat(location !== undefined)
  const PendingSkeleton =
    location !== undefined && isPastABeat ? skeletonAt(location.pathname) : null

  return PendingSkeleton === null ? <Outlet /> : <PendingSkeleton />
}

export const RootRoute: React.FC = () => {
  const navigate = useNavigate()

  return (
    <RouterProvider
      {...hrefResolution}
      navigate={(path, options) => {
        void Promise.resolve(navigate(path, options)).catch(
          ignoreSupersededNavigation
        )
      }}
    >
      <RoutedPage />
      <SiteFooter />
      <ScrollRestoration />
    </RouterProvider>
  )
}
