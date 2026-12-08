import type React from 'react'

import { BrandMark } from '@/presentation/components/brand-mark'
import {
  Bone,
  Lines,
  PageSkeleton,
  Press
} from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import '@/presentation/components/field.sass'
import './umpire-entry-page.sass'

/** The table code's form while it loads: its label, every line of its hint, the wide code field and the press that opens the match, in the form's own boxes. */
export const UmpireEntryPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton className='umpire-entry'>
      <div className='umpire-entry-form'>
        <BrandMark />
        <div className='field umpire-code-field'>
          <span className='field-label umpire-code-label'>
            <Lines>{translate('umpireEntry.code')}</Lines>
          </span>
          <span className='field-description'>
            <Lines>{translate('umpireEntry.hint')}</Lines>
          </span>
          <Bone className='field-input umpire-code-input' />
        </div>
        <Press variant='primary'>{translate('umpireEntry.submit')}</Press>
      </div>
    </PageSkeleton>
  )
}
