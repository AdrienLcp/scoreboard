import type React from 'react'

import { isClubCodeStored } from '@/infrastructure/storage/club-code-storage'
import {
  type OrganisedEvent,
  readOrganisedEvents
} from '@/infrastructure/storage/organised-events-storage'
import { BrandMark } from '@/presentation/components/brand-mark'
import {
  Bone,
  IconSlot,
  Lines,
  LoadingWords,
  PageSkeleton,
  Press
} from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import '@/features/demo/demo-page.sass'
import '@/presentation/components/field.sass'
import './home-page.sass'

/** A closed disclosure's panel: no height, but the gap above it, as the page's. */
const FoldedPanel: React.FC = () => <div />

/** A first visit's home, as `FirstRun` lays it: the headline, the demo's frame and its line, the lead, the club's name and the way to join one. */
const FirstRunBones: React.FC = () => {
  const translate = useTranslate()

  return (
    <div className='first-run'>
      <h1 className='home-hero'>
        <Lines>{translate('home.headline')}</Lines>
      </h1>
      <div className='demo-showcase'>
        <Bone className='demo-showcase-frame' />
        <span className='demo-showcase-line'>
          <Bone className='demo-live' />
          <Lines>{translate('home.showcase.live')}</Lines>
          <span className='demo-showcase-open'>
            <Lines>{translate('home.showcase.open')}</Lines>
            <IconSlot />
          </span>
        </span>
      </div>
      <p className='home-summary first-run-summary'>
        <Lines>{translate('home.lead')}</Lines>
      </p>
      <div className='first-run-form'>
        <div className='field'>
          <span className='field-label'>
            <Lines>{translate('home.firstRun.name')}</Lines>
          </span>
          <div className='home-inline-field'>
            <Bone className='field-input' />
            <Press variant='primary'>
              {translate('home.firstRun.create')}
              <IconSlot />
            </Press>
          </div>
        </div>
      </div>
      <div className='first-run-join home-fold'>
        <p className='home-hint'>
          <Lines>{translate('home.firstRun.known')}</Lines>
        </p>
        <Press className='home-fold-trigger' variant='quiet'>
          <IconSlot />
          {translate('home.firstRun.joinTitle')}
          <IconSlot />
        </Press>
        <FoldedPanel />
      </div>
    </div>
  )
}

/** How many of the events this device organised home lists. */
export const SHOWN_ORGANISED_EVENTS = 5

/** The events this device organised, inside a `.home-block`: the heading, a row each, already named, and the press opening a new one. */
export const OrganisedEventsBones: React.FC<{
  events: readonly OrganisedEvent[]
}> = ({ events }) => {
  const translate = useTranslate()

  return (
    <>
      <h2>
        <Lines>{translate('home.events.title')}</Lines>
      </h2>
      <ul className='home-rows'>
        {events.slice(0, SHOWN_ORGANISED_EVENTS).map((event) => (
          <li key={event.eventId}>
            <span className='home-row'>
              <span className='home-row-main'>
                <b>
                  <Lines>{event.name}</Lines>
                </b>
              </span>
              <IconSlot />
            </span>
          </li>
        ))}
      </ul>
      <Press className='home-block-action'>
        <IconSlot />
        {translate('home.events.newEvent')}
      </Press>
    </>
  )
}

/** The side column a first visit opens on: the events this device organised, if any, joining an event by its code, and the hall's TV. */
const FirstRunSideBones: React.FC = () => {
  const translate = useTranslate()
  const stored = readOrganisedEvents()
  const events = stored.status === 'success' ? stored.data : []

  return (
    <div className='home-side'>
      {events.length > 0 ? (
        <div className='home-block'>
          <OrganisedEventsBones events={events} />
        </div>
      ) : null}
      <div className='home-block'>
        <h2>
          <Lines>{translate('home.join.title')}</Lines>
        </h2>
        <p className='home-hint'>
          <Lines>{translate('home.join.scan')}</Lines>
        </p>
        <div className='home-fold'>
          <Press className='home-fold-trigger' variant='quiet'>
            {translate('home.join.open')}
            <IconSlot />
          </Press>
          <FoldedPanel />
        </div>
      </div>
      <div className='home-block'>
        <h2>
          <Lines>{translate('home.screen.title')}</Lines>
        </h2>
        <p className='home-hint'>
          <Lines>{translate('home.screen.hint')}</Lines>
        </p>
        <Press className='home-block-action'>
          <IconSlot />
          {translate('home.screen.open')}
        </Press>
      </div>
    </div>
  )
}

/** A club's home while its record is on the way: what it holds — a round to prepare, a free day, the season — is the record's to say, so the wait is said in words where it will stand. */
export const ClubHomeWait: React.FC = () => (
  <div className='home-lead'>
    <LoadingWords />
  </div>
)

/** Home while its code loads: the bar, then a first visit's two columns, or the wait for the club's. */
export const HomePageSkeleton: React.FC = () => {
  const translate = useTranslate()
  const hasClub = isClubCodeStored()

  return (
    <PageSkeleton className='home-page'>
      <header className='home-bar'>
        <div className='home-bar-in'>
          <BrandMark />
          <div className='home-bar-actions'>
            <Press variant='quiet'>
              <IconSlot />
              <span className='home-bar-label'>{translate('home.guide')}</span>
            </Press>
            {hasClub ? (
              <Press variant='quiet'>
                <IconSlot />
                <span className='home-bar-label'>
                  {translate('home.display')}
                </span>
              </Press>
            ) : null}
          </div>
        </div>
      </header>
      <div className='home-layout'>
        {hasClub ? (
          <ClubHomeWait />
        ) : (
          <>
            <div className='home-lead'>
              <FirstRunBones />
            </div>
            <FirstRunSideBones />
          </>
        )}
      </div>
    </PageSkeleton>
  )
}
