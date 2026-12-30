import { randomBytes } from 'node:crypto'

import { nowMs } from '../src/infrastructure/clock.ts'
import {
  drawSmartpingSerial,
  signSmartpingTimestamp,
  smartpingKeyOf,
  smartpingTimestampOf
} from '../src/infrastructure/smartping/smartping-signature.ts'

const HELP = `pnpm --filter @scoreboard/worker smartping:init [--dry-run]

Draws the worker's Smartping serial and registers it with the FFTT
(xml_initialisation), then prints the line for .dev.vars and the three
commands that set the secrets on the deployed worker. Run it once, when the
FFTT's key arrives or after it was reissued.

Needs SMARTPING_APP_ID and SMARTPING_PASSWORD in apps/worker/.dev.vars (or
the environment), never on the command line, so they stay out of the shell's
history.

Options:
  --dry-run  check the app ID and password are there, draw and sign a serial,
             and stop before calling the FFTT
  --help     this text

Writes: registers a serial with the FFTT; nothing on disk, nothing on the worker.
Exit codes: 0 registered (or dry run passed), 1 missing credentials or the FFTT
refused, 2 a bad option.`

const INITIALISATION_URL =
  'https://apiv2.fftt.com/mobile/pxml/xml_initialisation.php'

const options = process.argv.slice(2)
const unknown = options.filter(
  (option) => !['--dry-run', '--help'].includes(option)
)

if (options.includes('--help')) {
  console.info(HELP)
  process.exit(0)
}

if (unknown.length > 0) {
  console.error(`Unknown option ${unknown.join(' ')}\n\n${HELP}`)
  process.exit(2)
}

const appId = process.env.SMARTPING_APP_ID?.trim() ?? ''
const password = process.env.SMARTPING_PASSWORD ?? ''

if (appId === '' || password === '') {
  console.error(
    'Put SMARTPING_APP_ID and SMARTPING_PASSWORD in apps/worker/.dev.vars, then run this again.'
  )
  process.exit(1)
}

const serial = drawSmartpingSerial((count) => randomBytes(count))
const timestamp = smartpingTimestampOf(nowMs())
const url = new URL(INITIALISATION_URL)
url.searchParams.set('id', appId)
url.searchParams.set('serie', serial)
url.searchParams.set('tm', timestamp)
url.searchParams.set(
  'tmc',
  await signSmartpingTimestamp(smartpingKeyOf(password), timestamp)
)

if (options.includes('--dry-run')) {
  console.info(
    'Dry run: app ID and password found, a serial drawn and signed; the FFTT was not called.'
  )
  process.exit(0)
}

const response = await fetch(url)
const body = await response.text()
const granted = response.ok && /<appli>\s*1\s*<\/appli>/.test(body)

if (!granted) {
  console.error(
    `The FFTT refused the serial (HTTP ${response.status}):\n${body.slice(0, 500)}`
  )
  process.exit(1)
}

console.info(`Serial registered: ${serial}

1. Add it to apps/worker/.dev.vars:
   SMARTPING_SERIAL=${serial}

2. Set the three secrets on the deployed worker (each command asks for its value):
   Read-Host -MaskInput SMARTPING_APP_ID | pnpm --filter @scoreboard/worker exec cf workers secrets update SMARTPING_APP_ID --worker scoreboard --type secret_text
   Read-Host -MaskInput SMARTPING_PASSWORD | pnpm --filter @scoreboard/worker exec cf workers secrets update SMARTPING_PASSWORD --worker scoreboard --type secret_text
   Read-Host -MaskInput SMARTPING_SERIAL | pnpm --filter @scoreboard/worker exec cf workers secrets update SMARTPING_SERIAL --worker scoreboard --type secret_text
`)
