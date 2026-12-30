# Operations

Everything needed to run this app without help: one page per action, each
with its prerequisites, the exact command, what a good run prints, and the
errors met most often.

| Action                   | Command             | Page                                                 |
| ------------------------ | ------------------- | ---------------------------------------------------- |
| Deploy                   | `pnpm ship`         | [deploying.md](deploying.md)                         |
| Update the dependencies  | `pnpm deps:upgrade` | [updating-dependencies.md](updating-dependencies.md) |
| Understand the hosting   | —                   | [hosting.md](hosting.md)                             |
| Set or renew the secrets | `pnpm secrets:sync` | [secrets.md](secrets.md)                             |
| A step broke             | —                   | [troubleshooting.md](troubleshooting.md)             |

## Scripts

Every operation is one command; `--help` on any of them but `deps:upgrade`
(a chain of pnpm commands, which runs anyway) says what it does,
what it needs and how it exits. Exit codes: `0` done, `1` a step failed or
the state was refused (the message says which), `2` a bad option; `ci:watch --no-wait` exits `3` on a run still going.

| Command                                                       | What it is for, and when                                                                                                                         | Writes                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `pnpm ship`                                                   | Push `main` and follow the CI run that deploys it; to deploy                                                                                     | pushes `main`                                |
| `pnpm ci:watch [<sha>]`                                       | The CI run of a commit, job by job, and the failing log when it is red; after a push, or to read a failure                                       | nothing                                      |
| `pnpm storage [--alert-at <percent>]`                         | What each project holds of the 5 GB the Cloudflare account shares; to see who fills it                                                           | nothing                                      |
| `pnpm secrets:sync`                                           | The CI's Cloudflare secrets, from Bitwarden; for a new repository or a renewed token                                                             | GitHub repository secrets                    |
| `pnpm worker:secret <NAME> "<entry>"`                         | A secret the Worker reads, from its Bitwarden entry; after adding or renewing one (not the Smartping three: [secrets.md](secrets.md))            | the Worker's secret                          |
| `pnpm deps:upgrade`                                           | Every dependency, pnpm and Biome's config to their latest; when updating them                                                                    | `package.json`, the lockfile                 |
| `pnpm lighthouse`                                             | Every page at 100 in accessibility, best practices and SEO, inside its JS budget, after `pnpm build`; before shipping a visible change           | `apps/web/lighthouse-reports/`               |
| `pnpm --filter @scoreboard/worker smartping:init [--dry-run]` | Draw the worker's Smartping serial and register it with the FFTT; once, when the FFTT's key arrives ([secrets.md](secrets.md), _Worker secrets_) | a serial at the FFTT (none with `--dry-run`) |

## Where things live

| What                  | Where                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------- |
| The app               | https://scoreboard.adrienlcp.com — Cloudflare Worker `scoreboard`, deployed by CI                     |
| Its configuration     | `apps/worker/cloudflare.config.ts`: assets, Durable Objects, custom domain                            |
| Repository            | `AdrienLcp/scoreboard` on GitHub; a push to `main` runs `.github/workflows/ci.yml`                    |
| Secrets               | The personal Bitwarden account, read at run time; never a file in this repository, never a `.env`     |
| Worker secrets        | The three Smartping secrets, on the deployed Worker only ([secrets.md](secrets.md), _Worker secrets_) |
| Hosting identifiers   | `scripts/operations/hosting.ts`                                                                       |
| Bitwarden entry names | `scripts/operations/secret-entries.ts`                                                                |

## Tools on the machine

- Node 26 and pnpm through corepack (`corepack enable`), as `package.json` pins them.
- The Bitwarden CLI, `bw` — set up once, see [secrets.md](secrets.md).
- The GitHub CLI, `gh`, logged in (`gh auth status`) — `pnpm ship` uses it to
  follow the CI run. Without it, `pnpm ship` still pushes and prints the
  Actions page to watch.
