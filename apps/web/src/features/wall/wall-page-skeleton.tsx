import type React from 'react'

import { pageOrigin } from '@/infrastructure/browser'
import { BrandMark } from '@/presentation/components/brand-mark'
import { LinkText } from '@/presentation/components/link-text'
import {
  Bone,
  Lines,
  PageSkeleton
} from '@/presentation/components/page-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import '@/presentation/components/code-and-qr.sass'
import './wall-page.sass'
import './wall-page-skeleton.sass'

/** Stands for the code the TV is about to be given: as many characters, so its bones are as long. */
const CODE_TO_COME = 'XXXXXX'

/** The TV's waiting screen before its code is drawn: its title, the hints' lines, the code, the QR code and the address under it, each in the box `CodeAndQr` gives it. */
export const WallPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <PageSkeleton className='wall-page'>
      <header className='wall-header'>
        <BrandMark />
        <p className='wall-leave'>
          <Lines>{`${translate('wall.notTheTv')} ${translate('wall.home')}`}</Lines>
        </p>
      </header>
      <div className='wall-body'>
        <h1>{translate('wall.title')}</h1>
        <div className='code-and-qr'>
          <div className='code-and-qr-body'>
            <div className='code-and-qr-code'>
              <p>
                <Lines>{translate('wall.codeHint')}</Lines>
              </p>
              <strong>
                <Lines>{CODE_TO_COME}</Lines>
              </strong>
            </div>
            <div className='code-and-qr-square'>
              <Bone className='qr-code wall-skeleton-qr' />
              <p>
                <Lines>{translate('wall.scanHint')}</Lines>
              </p>
              <small>
                <Lines>
                  <LinkText url={`${pageOrigin()}/pair/${CODE_TO_COME}`} />
                </Lines>
              </small>
            </div>
          </div>
        </div>
      </div>
    </PageSkeleton>
  )
}
