<div align="center">

<a href="https://nationchat.org"><img src=".github/assets/banner.png" alt="NationCHAT, an IRC network online since 2014" width="100%"></a>

<br>

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fnationchat.org&style=flat-square&label=nationchat.org&up_color=177a58)](https://nationchat.org)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-335a47?style=flat-square)](LICENSE)
[![IRC](https://img.shields.io/badge/IRC-irc.nationchat.org-177a58?style=flat-square)](https://nationchat.org/webchat/)
[![Next.js](https://img.shields.io/badge/Next.js-16-1c362b?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-1c362b?style=flat-square&logo=react&logoColor=61dafb)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-1c362b?style=flat-square&logo=typescript&logoColor=3178c6)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-1c362b?style=flat-square&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com)
[![Node.js](https://img.shields.io/badge/Node.js-22-1c362b?style=flat-square&logo=nodedotjs&logoColor=5fa04e)](https://nodejs.org)

**[🌐 Website](https://nationchat.org)** &nbsp;·&nbsp;
**[💬 Webchat](https://nationchat.org/webchat/)** &nbsp;·&nbsp;
**[🖥️ Servers](https://nationchat.org/servers/)** &nbsp;·&nbsp;
**[📰 News](https://nationchat.org/news/)** &nbsp;·&nbsp;
**[🛟 Help](https://nationchat.org/help/)**

</div>

---

## 🌲 About

This is the source of **[nationchat.org](https://nationchat.org)**, the home of the NationCHAT IRC
network. It holds the public site (servers, services, help, policies, staff, news), a webchat
that runs in the browser, and self-service forms for X accounts and ZNC bouncers.

The site is a **static export**: `npm run build` turns it into plain HTML, CSS and JavaScript
that any web host can serve. The live parts (webchat, network status, account and bouncer
automation) talk to a small Node.js **gateway** on the network's hub server.

### Connect to the network

| | Address | Port |
| --- | --- | --- |
| 🔒 TLS | `irc.nationchat.org` | `6697` |
| 🔓 Plain | `irc.nationchat.org` | `6667` |
| 🌐 Browser | [nationchat.org/webchat](https://nationchat.org/webchat/) | |

Main channel: **`#NationCHAT`** &nbsp;·&nbsp; Help: **`#help`** &nbsp;·&nbsp; Bouncers: **`#NationBNC`**

## ✨ Features

| | |
| --- | --- |
| 💬 **Webchat** | Full IRC client in the browser over Socket.IO, with WEBIRC so the network sees each visitor's real address. |
| 🆔 **X accounts** | Register, log in and reset passwords for the GNUWorld X channel service, straight from the site. |
| 🧰 **Instant ZNC bouncers** | Request a free BNC and get it provisioned in seconds, with its own vanity host. |
| 🗺️ **Live network status** | Server list with latency probes and a world map of the network. |
| 📰 **News and guides** | Articles, topic pages and an RSS feed (`/feed.xml`). |
| 🔎 **SEO built in** | Per-page metadata, JSON-LD, Open Graph images, sitemap and robots. |
| 🚀 **Safe deploys** | Hash-based FTPS deploy tool that only uploads what changed and never touches server-side apps. |

## 🏗️ Architecture

```mermaid
flowchart LR
    V([Visitor]) -->|HTTPS| W[Static site<br/>nationchat.org]
    W -->|forms| P[submit.php<br/>on the web host]
    W -->|webchat, status| G[Gateway<br/>Node.js + Socket.IO]
    P -->|shared secret| G
    G -->|WEBIRC| I[(IRC server)]
    G -->|accounts| D[(X service<br/>PostgreSQL)]
    G -->|bouncers| Z[(ZNC)]
```

## 🧱 Tech stack

| Part | Technology |
| --- | --- |
| Frontend | Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript, Tailwind CSS 3 |
| Webchat client | `socket.io-client` |
| Network map | `d3-geo`, `topojson-client`, `world-atlas` |
| Gateway | Node.js 22, Express 5, Socket.IO, `irc-framework`, `pg` |
| Forms backend | PHP (`public/api/submit.php`) on the web host |
| Bot protection | Cloudflare Turnstile, honeypot, rate limits |
| Deploy | `scripts/deploy.py` (Python 3, standard library only) |

## 📁 Project layout

```text
app/                     Next.js routes, one folder per page
├── components/          Shared UI: header, footer, page layout, webchat widget, map, Turnstile
├── lib/                 Gateway client, form helpers, SEO and JSON-LD helpers
├── news/                Articles, guides, tag pages and RSS data
├── sitemap.ts           Generated sitemap.xml
└── robots.ts            Generated robots.txt
public/                  Static files, copied as-is into the build
├── api/submit.php       Form handler (contact, X accounts, BNC requests)
└── downloads/xcmds/     X command reference in seven languages
backend/                 Webchat and automation gateway (Node.js)
deploy/gateway/          Docker Compose file and Caddy snippet for the gateway
scripts/deploy.py        FTPS deploy tool for the static site
legacy_backup/           HTML of the previous site, kept for reference
```

## 🚀 Getting started

**Requirements:** Node.js 20 or newer, npm, and Python 3.9 or newer for the deploy tool.

```zsh
git clone https://github.com/usmanaliqureshi/nationchat-website.git
cd nationchat-website
npm install
cp .env.example .env.local      # then edit the values
npm run dev                     # http://localhost:3000
```

For the webchat, run the gateway in a second terminal:

```zsh
cd backend
npm install
npm start                       # http://localhost:3001
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run lint` | ESLint over the whole project |
| `npm run build` | Static export into `out/` |
| `npm run build:prod` | Static export with the production gateway and site URLs |

## ⚙️ Configuration

Every setting is listed in [`.env.example`](.env.example) with a short note.

**Frontend** (compiled into the JavaScript at build time):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GATEWAY_URL` | Public URL of the gateway |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, sitemap and feed |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Support address shown on the site |
| `NEXT_PUBLIC_FORMSUBMIT_ID` | Optional FormSubmit alias that keeps the staff address out of the page source |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional Cloudflare Turnstile site key for the BNC form |

> [!IMPORTANT]
> A production build **refuses to run** when `NEXT_PUBLIC_GATEWAY_URL` is missing, not
> `https://`, or points at localhost. Set `ALLOW_INSECURE_GATEWAY=1` only for a local test build.

**Gateway** settings (IRC server, WEBIRC, rate limits, CORS, database, ZNC and automation)
come from environment variables. Real values live only on the server, never in the repository.

**Form handler:** create `public/api/config.php` on the web host from
[`config.example.php`](public/api/config.example.php). It is git-ignored.

## 📦 Deploying

### Static site

`scripts/deploy.py` uploads `out/` over FTPS. It keeps a manifest of SHA-256 hashes on the
server and uploads only the files that changed.

```zsh
cp .env.deploy.example .env.deploy           # FTP details, git-ignored
npm run build:prod

python3 scripts/deploy.py deploy --dry-run   # show what would change
python3 scripts/deploy.py deploy             # upload changed files
python3 scripts/deploy.py deploy --only api/submit.php
python3 scripts/deploy.py ls [path] [-r]     # list remote files
python3 scripts/deploy.py backup             # download a copy of the web root
```

> [!NOTE]
> The tool never deletes anything unless `--prune` is given, and then only files it uploaded
> itself. Server-side apps in the web root (`cstats`, `chat`, `apply`, `wiki`, `bnc`, `idlerpg`,
> `status` and the rest of `PROTECTED`) are never uploaded to or deleted. Assets go up before
> pages and `.htaccess` goes last, so visitors never load a page whose files are missing.

### Gateway

The gateway runs as a hardened Docker container (read-only file system, no capabilities,
memory and CPU limits) behind Caddy on the hub server:

```zsh
cd deploy/gateway
docker compose -p nationchat-gateway up -d --build
```

Put `AUTOMATION_SECRET`, `PG_PASSWORD` and `ZNC_PASSWORD` in `deploy/gateway/gateway.env`
first. Without `AUTOMATION_SECRET` the automation endpoints answer `503` and stay off.

## 🛡️ BNC request protection

Free bouncers attract abuse, so the request form is layered:

| Layer | Where | What it stops |
| --- | --- | --- |
| 🤖 Cloudflare Turnstile | Form and `submit.php` | Bots and scripted requests (on once both keys are set) |
| 🍯 Honeypot field | Form and `submit.php` | Simple form-filling bots |
| 🆔 X account must exist | Gateway | Requests for made-up accounts |
| ⏳ Account age (7 days) | Gateway | Throwaway accounts made just to grab a bouncer |
| 📧 Registered email only | Gateway | Claiming someone else's X account: details go to the owner's inbox |
| 🗑️ Temporary email block | Gateway | Disposable inboxes (about 10,000 domains, CC0 list) |
| 🔢 Limits | Gateway | One BNC per X account and per email, three requests per IP per day |

All limits can be tuned with the `BNC_*` variables in `.env.example`.

## 🔐 Security

- Never commit `.env*` files, `public/api/config.php` or any credential. All secrets are read
  from the environment or from git-ignored files.
- Found a vulnerability? Please report it privately to the network staff (email on the
  [contact page](https://nationchat.org/contact/)) instead of opening a public issue.

## 🤝 Contributing

1. Create a feature branch.
2. Keep changes small and focused.
3. Run `npm run lint` and `npm run build:prod` before you open a pull request.

Ideas and questions are welcome in **`#help`** on the network.

## 📜 License

Released under the [GNU General Public License v3.0](LICENSE).

<div align="center">
<br>
<sub>Built and maintained by the NationCHAT team &nbsp;·&nbsp; Serving the IRC community since 2014</sub>
</div>
