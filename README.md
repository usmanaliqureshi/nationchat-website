# NationCHAT Website

The website of [NationCHAT](https://nationchat.org), an IRC network. It covers the network's
public pages (servers, services, help, policies, staff and teams, news), a browser-based
webchat, and the forms for X account registration, BNC requests and contact.

The site is a **Next.js static export**: `npm run build` produces plain HTML, CSS and JS in
`out/`, which is uploaded to an ordinary web host over FTPS. Live features (webchat, network
status, account and BNC automation) talk to a small Node.js **gateway** that runs on the
network's hub server.

## Stack

| Part | Technology |
| --- | --- |
| Frontend | Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript, Tailwind CSS 3 |
| Webchat client | `socket.io-client` |
| World map | `d3-geo`, `topojson-client`, `world-atlas` |
| Gateway | Node.js 22, Express 5, Socket.IO, `irc-framework`, `pg` |
| Forms backend | PHP (`public/api/submit.php`) on the web host |
| Deploy | `scripts/deploy.py` (Python 3, standard library only) |

## Project layout

```
app/                 Next.js routes, one folder per page
  components/        Shared UI (header, footer, page layout, webchat widget, map, ...)
  lib/               Gateway client, form helpers, SEO and JSON-LD schema helpers
  news/              News articles, guides, tag pages and the RSS feed data
  feed.xml/          RSS feed route
  sitemap.ts         Generated sitemap.xml
  robots.ts          Generated robots.txt
public/              Static files copied as-is into the build
  api/submit.php     Form handler (contact, X account, BNC requests)
  api/config.example.php  Template for the form handler's private config
  downloads/xcmds/   X command reference in several languages
backend/             Webchat and automation gateway (Node.js)
deploy/gateway/      Docker Compose file and Caddy snippet for the gateway
scripts/deploy.py    FTPS deploy tool for the static site
legacy_backup/       HTML of the previous site, kept for reference
```

## Requirements

- Node.js 20 or newer (the gateway image uses Node.js 22)
- npm
- Python 3.9 or newer, for the deploy tool

## Local development

```zsh
npm install
cp .env.example .env.local      # then edit the values
npm run dev                     # http://localhost:3000
```

To use the webchat locally, run the gateway in a second terminal:

```zsh
cd backend
npm install
npm start                       # http://localhost:3001
```

`npm run lint` runs ESLint over the project.

## Environment variables

`.env.example` lists every setting with a short note. The frontend ones:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GATEWAY_URL` | Public URL of the gateway. Compiled into the JS. |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, used for metadata, sitemap and feed. |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Support address shown on the site. |
| `NEXT_PUBLIC_FORMSUBMIT_ID` | Optional FormSubmit alias, keeps the staff address out of the page source. |

Because this is a static export, `NEXT_PUBLIC_*` values are baked in at build time.
A production build **refuses to run** if `NEXT_PUBLIC_GATEWAY_URL` is missing, not `https://`,
or points at localhost. Set `ALLOW_INSECURE_GATEWAY=1` only for a local test build.

The gateway reads its settings (IRC server, WEBIRC, rate limits, CORS, database and
automation credentials) from environment variables. Real values live only on the server
and are never committed.

## Production build

```zsh
npm run build:prod
```

This sets the production gateway and site URLs and writes the static site to `out/`.

## Deploying the static site

`scripts/deploy.py` uploads `out/` to the web host over FTPS. It keeps a manifest of SHA-256
hashes on the server and uploads only files that changed.

```zsh
cp .env.deploy.example .env.deploy   # fill in the FTP details (git-ignored)

python3 scripts/deploy.py deploy --dry-run   # show what would change
python3 scripts/deploy.py deploy             # upload changed files
python3 scripts/deploy.py deploy --prune     # also remove files an earlier deploy uploaded
python3 scripts/deploy.py ls [path] [-r]     # list remote files
python3 scripts/deploy.py backup             # download a copy of the web root
```

Safety rules built into the tool:

- Nothing is deleted unless `--prune` is given, and `--prune` only removes files the tool
  itself uploaded earlier.
- Server-side apps in the web root (`cstats`, `chat`, `apply`, `wiki`, `bnc`, `idlerpg`,
  `status` and others listed in `PROTECTED`) are never uploaded to or deleted.
- Assets are uploaded before pages, and `.htaccess` last, so visitors never get a page that
  points at files not uploaded yet.

The form handler needs `public/api/config.php` on the server. Create it from
`public/api/config.example.php`; it is git-ignored.

## Gateway

`backend/server.js` serves:

- the webchat: Socket.IO connections bridged to the IRC server, with per-IP and global
  connection limits and optional WEBIRC so the IRC server sees the visitor's real address
- `/health` and `/probe` for status checks
- `/api/automation/...` endpoints, protected by a shared secret, used by the form handler
  for X account registration, login checks, password resets and BNC provisioning

It runs as a Docker container on the hub server, behind Caddy:

```zsh
cd deploy/gateway
docker compose -p nationchat-gateway up -d --build
```

See the comments in `deploy/gateway/docker-compose.yml` and `Caddyfile.snippet`.

Before a production start, set `AUTOMATION_SECRET`, `PG_PASSWORD` and
`ZNC_PASSWORD` in `deploy/gateway/gateway.env`. Without `AUTOMATION_SECRET` the automation
endpoints answer `503` and stay off.

## Operations

Notes on the network services themselves (IRC server, X, ZNC bouncer, ident, DNS) are kept
private and are not part of this repository. The main rule for anyone working on them: do not
restart the IRC server, X or ZNC without approval, because every restart drops live users.

## Contributing

Work happens on feature branches. Keep changes small, run `npm run lint` and a production
build before opening a pull request, and never commit `.env*` files, `public/api/config.php`
or any credentials.

## License

GNU General Public License v3.0. See [LICENSE](LICENSE).
