import type React from 'react'

import { readOrganisedEvents } from '@/infrastructure/storage/organised-events-storage'
import { BrandMark } from '@/presentation/components/brand-mark'
import {
  IconSlot,
  Lines,
  LoadingWords,
  PageSkeleton,
  Press
} from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import '@/presentation/components/message-page.sass'
import './wall-pairing-page.sass'
import './wall-pairing-page-skeleton.sass'

/** Stands for the screen's code in the address: as many characters, so its bones are as long. */
const CODE_TO_COME = 'XXXXXX'

/**
 * The pairing page while it loads, as the events this phone organised decide
 * it: none draws the two ways to pair, several their presses, and a single one
 * is opened at once, so its wait is said in words.
 */
export const WallPairingPageSkeleton: React.FC = () => {
  const translate = useTranslate()
  const stored = readOrganisedEvents()
  const events = stored.status === 'success' ? stored.data : []

  return (
    <PageSkeleton className='message-page' saysWords={events.length === 1}>
      <div className='message-page-body'>
        <BrandMark />
        <h1>{translate('wallPairing.title')}</h1>
        {events.length === 1 ? <LoadingWords /> : null}
        {events.length === 0 ? (
          <>
            <p>
              <Lines>{translate('wallPairing.none.detail')}</Lines>
            </p>
            <ul className='wall-pairing-ways'>
              <li>
                <IconSlot />
                <p>
                  <Lines>{translate('wallPairing.none.scan')}</Lines>
                </p>
              </li>
              <li>
                <IconSlot />
                <p>
                  <Lines>{translate('wallPairing.none.type')}</Lines>{' '}
                  <strong>
                    <Lines>{CODE_TO_COME}</Lines>
                  </strong>
                </p>
              </li>
            </ul>
          </>
        ) : null}
        {events.length > 1 ? (
          <>
            <p>
              <Lines>
                {translate('wallPairing.choose', { code: CODE_TO_COME })}
              </Lines>
            </p>
            <ul className='wall-pairing-events'>
              {events.map((event) => (
                <li key={event.eventId}>
                  <Press>
                    <IconSlot />
                    {event.name}
                  </Press>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </PageSkeleton>
  )
}
