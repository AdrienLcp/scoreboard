import { WaitingStatus } from '@adrienlcp/react'
import type React from 'react'
import {
  createContext,
  use,
  useLayoutEffect,
  useState,
  ViewTransition
} from 'react'

import { useTranslate } from '@/presentation/i18n/i18n-context'

import type { ButtonVariant } from './button'
import { withClass } from './class-names'
import { Main } from './main'

import './button.sass'
import './icon.sass'
import './page-skeleton.sass'

/** Waits on screen now — skeletons — and since when one has been: a skeleton taking another's place (the page's code arrived, its data has not) carries on the fade the wait began instead of starting it again. */
let waitsShown = 0
let waitingSince = 0

const holdWait = (since: number): (() => void) => {
  if (waitsShown === 0) {
    waitingSince = since
  }
  waitsShown += 1

  return () => {
    waitsShown -= 1
  }
}

const HasWaitedContext = createContext(false)

/** Around a skeleton `NavigationStage` draws: the navigation already waited its beat, so the skeleton stands at once, its arrival the view transition's. */
export const HasWaited: React.FC<{ children: React.ReactNode }> = ({
  children
}) => <HasWaitedContext value>{children}</HasWaitedContext>

/** How long a wait has already been on screen when this skeleton comes, as the style that carries its fade on. */
const useCarriedFade = (): React.CSSProperties | undefined => {
  const hasWaited = use(HasWaitedContext)
  const [shownFor] = useState(() => {
    if (waitsShown > 0) {
      return performance.now() - waitingSince
    }

    return hasWaited ? Number.POSITIVE_INFINITY : null
  })

  useLayoutEffect(
    () => holdWait(hasWaited ? Number.NEGATIVE_INFINITY : performance.now()),
    [hasWaited]
  )

  if (shownFor === null) {
    return undefined
  }

  return Number.isFinite(shownFor)
    ? { '--skeleton-shown-for': `${Math.round(shownFor)}ms` }
    : { animation: 'none' }
}

type PageSkeletonProps = {
  /** The page's or the part's own layout class, so the skeleton stands in the boxes it will fill. */
  className: string
  /** Its regions, drawn as `Bone`s. */
  children: React.ReactNode
  /** It says the wait in `LoadingWords`, which leave at once as the screen lands instead of standing under it. */
  saysWords?: boolean
}

/** The screen to come while its code or its data is on the way: hidden from assistive technology, which hears the wait instead. */
export const PageSkeleton: React.FC<PageSkeletonProps> = ({
  children,
  className,
  saysWords = false
}) => {
  const translate = useTranslate()
  const carriedFade = useCarriedFade()

  return (
    <>
      <Main
        aria-hidden
        className={withClass('page-skeleton', className)}
        exit={saysWords ? 'words-leave' : 'fade-leave'}
        style={carriedFade}
      >
        {children}
      </Main>
      <WaitingStatus label={translate('app.loading')} />
    </>
  )
}

/**
 * A part of a page whose data is on the way, the rest of the page standing:
 * its blocks fade in after a beat, and cross-fade out as the part arrives,
 * itself wrapped in `Revealed`.
 */
export const RegionSkeleton: React.FC<PageSkeletonProps> = ({
  children,
  className,
  saysWords = false
}) => {
  const translate = useTranslate()
  const carriedFade = useCarriedFade()

  return (
    <>
      <ViewTransition
        default='none'
        exit={saysWords ? 'words-leave' : 'fade-leave'}
      >
        <div
          aria-hidden
          className={withClass('page-skeleton', className)}
          style={carriedFade}
        >
          {children}
        </div>
      </ViewTransition>
      <WaitingStatus label={translate('app.loading')} />
    </>
  )
}

/** What takes a `RegionSkeleton`'s place, fading in over it as it fades out. */
export const Revealed: React.FC<{ children: React.ReactNode }> = ({
  children
}) => (
  <ViewTransition default='none' enter='fade-reveal'>
    {children}
  </ViewTransition>
)

/**
 * Text the screen to come already knows, drawn as one bone per line it will
 * wrap to: the words stand invisible in the page's own element, so every
 * line lands where the page's will.
 */
export const Lines: React.FC<{ children: React.ReactNode }> = ({
  children
}) => <span className='bone-lines'>{children}</span>

/** A press the screen to come will hold, at the size its label and icons give it: `icon` draws a slot an icon will fill. */
export const Press: React.FC<{
  children: React.ReactNode
  className?: string
  variant?: ButtonVariant
}> = ({ children, className, variant = 'secondary' }) => (
  <span className={withClass(`button ${variant} press-bone`, className)}>
    {children}
  </span>
)

/** The room an icon will take in a `Press` or a line. */
export const IconSlot: React.FC = () => <span className='icon' />

/** The wait said in words where the content will stand, for a screen whose shape is not known yet: screen readers hear it from the skeleton's `WaitingStatus`. Its skeleton `saysWords`. */
export const LoadingWords: React.FC<{ className?: string }> = ({
  className
}) => {
  const translate = useTranslate()

  return (
    <p aria-hidden className={withClass('loading-words', className)}>
      {translate('app.loading')}
    </p>
  )
}

/** One block of the screen to come; its class gives it the size of what it stands for. */
export const Bone: React.FC<{ className?: string }> = ({ className }) => (
  <span className={withClass('bone', className)} />
)
