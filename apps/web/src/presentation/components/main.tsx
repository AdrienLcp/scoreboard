import type React from 'react'
import { ViewTransition } from 'react'

import './main.sass'

const MAIN_ID = 'main'

const keepBackgroundClicksInert = (
  event: React.MouseEvent<HTMLElement>
): void => {
  if (event.target === event.currentTarget) {
    event.preventDefault()
  }
}

/**
 * The page's landmark: where a skip link points and focus lands after a
 * navigation. It cross-fades in and out, so a page, its skeleton and the next
 * page take each other's place without a cut.
 */
export const Main: React.FC<
  Omit<React.ComponentProps<'main'>, 'id' | 'onMouseDown' | 'tabIndex'> & {
    /** How it leaves: `words-leave` for a wait said in words, which goes at once rather than standing under the arriving page. */
    exit?: 'fade-leave' | 'words-leave'
  }
> = ({ exit = 'fade-leave', ...props }) => (
  <ViewTransition default='none' enter='fade-reveal' exit={exit}>
    <main
      {...props}
      id={MAIN_ID}
      onMouseDown={keepBackgroundClicksInert}
      tabIndex={-1}
    />
  </ViewTransition>
)
