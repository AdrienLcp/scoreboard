import type React from 'react'

import { isClubCodeStored } from '@/infrastructure/storage/club-code-storage'
import { BrandMark } from '@/presentation/components/brand-mark'
import {
  IconSlot,
  Lines,
  PageSkeleton,
  Press
} from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'
import { RichText } from '@/presentation/i18n/rich-text'

import './guide-page.sass'

const bold = (children: string): React.ReactNode => <strong>{children}</strong>

type StepKey = 'club' | 'day' | 'room' | 'screen'

/** The guide while its page loads: its title, then every line of its lead, its four steps and its presses, each where the page sets it. */
export const GuidePageSkeleton: React.FC = () => {
  const translate = useTranslate()
  const rich = (
    key:
      | 'guide.steps.club.aside'
      | 'guide.steps.club.body'
      | 'guide.steps.day.aside'
      | 'guide.steps.day.body'
      | 'guide.steps.room.body'
  ) => <RichText parts={translate.rich(key, { b: bold })} />
  const steps: readonly {
    aside: React.ReactNode
    body: React.ReactNode
    key: StepKey
  }[] = [
    {
      aside: rich('guide.steps.club.aside'),
      body: rich('guide.steps.club.body'),
      key: 'club'
    },
    {
      aside: rich('guide.steps.day.aside'),
      body: rich('guide.steps.day.body'),
      key: 'day'
    },
    {
      aside: null,
      body: (
        <RichText
          parts={translate.rich('guide.steps.screen.body', {
            b: bold,
            site: window.location.host
          })}
        />
      ),
      key: 'screen'
    },
    {
      aside: translate('guide.steps.room.aside'),
      body: rich('guide.steps.room.body'),
      key: 'room'
    }
  ]

  return (
    <PageSkeleton className='guide-page'>
      <header className='guide-bar'>
        <span className='guide-home'>
          <BrandMark />
        </span>
      </header>
      <div className='guide-document'>
        <h1 className='guide-title'>{translate('guide.title')}</h1>
        <p className='guide-lead'>
          <Lines>{translate('guide.lead')}</Lines>
        </p>
        <ol className='guide-steps'>
          {steps.map((step, index) => (
            <li className='guide-step' key={step.key}>
              <span className='guide-step-figure'>
                <Lines>{index + 1}</Lines>
              </span>
              <div className='guide-step-body'>
                <h2>
                  <Lines>{translate(`guide.steps.${step.key}.title`)}</Lines>
                </h2>
                <p>
                  <Lines>{step.body}</Lines>
                </p>
                {step.aside === null ? null : (
                  <p className='guide-aside'>
                    <Lines>{step.aside}</Lines>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className='guide-close'>
          {isClubCodeStored() ? (
            <Press variant='primary'>
              <IconSlot />
              {translate('guide.back')}
            </Press>
          ) : (
            <Press variant='primary'>
              {translate('guide.create')}
              <IconSlot />
            </Press>
          )}
          <Press>
            <IconSlot />
            {translate('guide.demo')}
          </Press>
          <Press variant='quiet'>
            <IconSlot />
            {translate('guide.print')}
          </Press>
        </div>
      </div>
    </PageSkeleton>
  )
}
