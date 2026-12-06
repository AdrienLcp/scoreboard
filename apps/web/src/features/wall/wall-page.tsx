import type React from 'react'
import { useEffect, useState } from 'react'

import type { PairedWall } from '@scoreboard/protocol/routes'

import { DisplayPageSkeleton } from '@/features/display/display-page-skeleton'
import { pageOrigin } from '@/infrastructure/browser'
import { warnOnFailure } from '@/infrastructure/diagnostics'
import {
  displayOfPathFor,
  displayPathFor,
  paths,
  useIsNewWallPairingAsked,
  useReplaceWith,
  wallPairingPathFor
} from '@/infrastructure/router/navigation'
import {
  forgetPairedWall,
  readPairedWall,
  rememberPairedWall
} from '@/infrastructure/storage/paired-wall-storage'
import { BrandMark } from '@/presentation/components/brand-mark'
import { CodeAndQr } from '@/presentation/components/code-and-qr'
import { TextLink } from '@/presentation/components/link'
import { Main } from '@/presentation/components/main'
import { DocumentTitle } from '@/presentation/head/document-title'
import { useTranslate } from '@/presentation/i18n/i18n-context'

import { useWallPairing } from './use-wall-pairing'
import { WallPageSkeleton } from './wall-page-skeleton'

import './wall-page.sass'

const pathOfWall = ({ displayId, eventId }: PairedWall): string =>
  displayId === null
    ? displayPathFor(eventId)
    : displayOfPathFor({ displayId, eventId })

/** The display this TV remembers, unless `?new` asks for a fresh code, which also forgets it. */
const rememberedWallOrNone = (
  isNewPairingAsked: boolean
): PairedWall | null => {
  if (isNewPairingAsked) {
    forgetPairedWall()

    return null
  }

  const stored = readPairedWall()

  return stored.status === 'success' ? stored.data : null
}

const WaitingWall: React.FC = () => {
  const translate = useTranslate()
  const replaceWith = useReplaceWith()
  const view = useWallPairing((wall) => {
    warnOnFailure(
      rememberPairedWall(wall),
      'Paired display not kept on this TV'
    )
    replaceWith(pathOfWall(wall))
  })

  if (view.status === 'opening') {
    return <WallPageSkeleton />
  }

  return (
    <Main className='wall-page'>
      <DocumentTitle>{translate('wall.title')}</DocumentTitle>
      <header className='wall-header'>
        <BrandMark />
        <p className='wall-leave'>
          {translate('wall.notTheTv')}{' '}
          <TextLink href={paths.home}>{translate('wall.home')}</TextLink>
        </p>
      </header>
      <div className='wall-body'>
        <h1>{translate('wall.title')}</h1>
        {view.status === 'waiting' ? (
          <CodeAndQr
            code={view.code}
            codeHint={translate('wall.codeHint')}
            qrLabel={translate('wall.qrLabel')}
            scanHint={translate('wall.scanHint')}
            url={`${pageOrigin()}${wallPairingPathFor(view.code)}`}
          />
        ) : (
          <p className='wall-status' role='status'>
            {translate('wall.offline')}
          </p>
        )}
      </div>
    </Main>
  )
}

/**
 * What a TV opens first: a code and a QR code for the organiser, then the
 * event's display as soon as they claim it. Several screens pair the same
 * event one after the other. A TV paired once goes straight back to its
 * display on the next visit, drawing that display's skeleton on the way.
 */
export const WallPage: React.FC = () => {
  const replaceWith = useReplaceWith()
  const isNewPairingAsked = useIsNewWallPairingAsked()
  const [remembered] = useState(() => rememberedWallOrNone(isNewPairingAsked))

  useEffect(() => {
    if (remembered !== null) {
      replaceWith(pathOfWall(remembered))
    }
  }, [remembered, replaceWith])

  return remembered === null ? <WaitingWall /> : <DisplayPageSkeleton />
}
