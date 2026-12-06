import { WaitingStatus } from '@adrienlcp/react'
import type React from 'react'
import {
  startTransition,
  useLayoutEffect,
  useState,
  ViewTransition
} from 'react'

import { useTranslate } from '@/presentation/i18n/i18n-context'

import { withClass } from './class-names'
import { Main } from './main'

import './page-skeleton.sass'

/** Waits on screen now — skeletons, a navigation not yet past its beat — and since when one has been: a skeleton taking another's place (the page's code arrived, its data has not) carries on the fade the wait began instead of starting it again. */
let waitsShown = 0
let waitingSince = 0

const holdWait = (): (() => void) => {
  if (waitsShown === 0) {
    waitingSince = performance.now()
  }
  waitsShown += 1

  return () => {
    waitsShown -= 1
  }
}

/** How long a wait has already been on screen when this skeleton comes, as the style that carries its fade on. */
const useCarriedFade = (): React.CSSProperties | undefined => {
  const [shownFor] = useState(() =>
    waitsShown > 0 ? performance.now() - waitingSince : null
  )

  useLayoutEffect(holdWait, [])

  return shownFor === null
    ? undefined
    : { '--skeleton-shown-for': `${Math.round(shownFor)}ms` }
}

/** Under this, a wait shows nothing new: the screen being left stays up, and the press that started it says it is pending. */
const WAIT_BEAT_MS = 250

/** Whether a wait has outlasted its beat, so the skeleton of what comes may take the screen. */
export const useIsWaitingPastABeat = (isWaiting: boolean): boolean => {
  const [isPastABeat, setIsPastABeat] = useState(false)

  useLayoutEffect(() => {
    if (!isWaiting) {
      return
    }

    const releaseWait = holdWait()
    const beat = setTimeout(() => {
      startTransition(() => {
        setIsPastABeat(true)
      })
    }, WAIT_BEAT_MS)

    return () => {
      clearTimeout(beat)
      releaseWait()
      setIsPastABeat(false)
    }
  }, [isWaiting])

  return isWaiting && isPastABeat
}

type PageSkeletonProps = {
  /** The page's or the part's own layout class, so the skeleton stands in the boxes it will fill. */
  className: string
  /** Its regions, drawn as `Bone`s. */
  children: React.ReactNode
}

/** The screen to come while its code or its data is on the way: hidden from assistive technology, which hears the wait instead. */
export const PageSkeleton: React.FC<PageSkeletonProps> = ({
  children,
  className
}) => {
  const translate = useTranslate()
  const carriedFade = useCarriedFade()

  return (
    <>
      <Main
        aria-hidden
        className={withClass('page-skeleton', className)}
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
  className
}) => {
  const translate = useTranslate()
  const carriedFade = useCarriedFade()

  return (
    <>
      <ViewTransition default='none' exit='auto'>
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
  <ViewTransition default='none' enter='auto'>
    {children}
  </ViewTransition>
)

/** One block of the screen to come; its class gives it the size of what it stands for. */
export const Bone: React.FC<{ className?: string }> = ({ className }) => (
  <span className={withClass('bone', className)} />
)
