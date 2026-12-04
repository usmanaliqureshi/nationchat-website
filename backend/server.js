/**
 * NationCHAT Gateway
 * --------------------------------------------------------
 * Bridges browser <-> IRC over Socket.IO using irc-framework.
 *
 * Scalability & reliability features:
 *  - Fully env-driven config (no hardcoded hosts/ports).
 *  - Automatic reconnection with exponential backoff + jitter,
 *    including graceful recovery from "reconnect too fast --
 *    throttled" rejections.
 *  - Classified connect errors surfaced to the client so the UI
 *    can show real reasons (throttled / banned / dns / refused).
 *  - Optional TLS (+6697) with self-signed cert tolerance.
 *  - Per-socket command rate limiting to protect the network.
 *  - Whitelisted IRC servers + input validation.
 *  - /health endpoint for load-balancer checks + graceful shutdown.
 *
 * Env vars (all optional):
 *   GATEWAY_PORT=3001                CORS_ORIGIN=*
 *   IRC_SERVER=irc.nationchat.org    IRC_PORT=6667
 *   IRC_USE_SSL=false                IRC_PORT_SSL=6697
 *   IRC_ALLOW_SELF_SIGNED=false
 *   ALLOWED_SERVERS=a,b,c
 *   IRC_MAX_RETRIES=5                IRC_RETRY_BASE_MS=2000
 *   IRC_RETRY_MAX_MS=30000           IRC_REGISTRATION_TIMEOUT_MS=20000
 *   TRUST_PROXY=false                (true when behind nginx: read client IP from X-Forwarded-For)
 *   MAX_CONN_PER_IP=5                MAX_TOTAL_CONN=500
 *   WEBIRC_PASSWORD=                 WEBIRC_GATEWAY=nationchat-web
 *   GATEWAY_LOG_FILE=./logs/gateway.log   GATEWAY_LOG_MAX_MB=20
 *   IRC_SERVER_ALIASES=irc.nationchat.org=nc-ircd,newyork.nationchat.org=nc-ircd
 *                                    (public name users pick -> address the gateway dials)
 */

const express = require('express');
const http = require('http');
const net = require('node:net');
const tls = require('node:tls');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cors = require('cors');
const { Server } = require('socket.io');
const IrcClientFactory = require('irc-framework');
const { Pool } = require('pg');

// Numerics that build the "real IRC" connect experience in the web status window.
const CONNECT_INFO_CODES = new Set([
    '001', '002', '003', '004', // welcome / your host / created / version
    '251', '252', '253', '254', '255', '265', '266', // LUSERS
    '333', '375', '372', '376', '422', // MOTD
    '396', // hidden host set
    '305', '306', // unmasked away / now away
]);

// Human-readable formatting for raw server numerics -> status window.
function formatNumeric(code, parts, rawText) {
    switch (code) {
        case '001':
            return rawText || `Welcome to the NationCHAT IRC Network, ${parts[2] || ''}!`;
        case '002':
            return rawText || `Your host is ${parts[3] || ''}`;
        case '003':
            return rawText || `This server was created ...`;
        case '004':
            return `Server: ${parts[3] || ''} — version ${parts[4] || ''}`;
        case '251':
        case '255':
        case '265':
        case '266':
            return rawText || 'Network stats';
        case '252':
            return `${parts[3] || 0} ${rawText || 'operator(s) online'}`;
        case '253':
            return `${parts[3] || 0} ${rawText || 'unknown connection(s)'}`;
        case '254':
            return `${parts[3] || 0} ${rawText || 'channels formed'}`;
        case '305':
            return rawText || 'You are no longer marked as being away.';
        case '306':
            return rawText || 'You have been marked as being away.';
        case '372':
            return rawText && rawText.startsWith('- ') ? rawText.slice(2) : (rawText || '');
        case '422':
            return rawText || 'MOTD file is missing (none provided by server).';
        default:
            return rawText || '';
    }
}

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const num = (v, d) => (Number.isFinite(parseInt(v, 10)) ? parseInt(v, 10) : d);
const bool = (v) => v === 'true' || v === '1';

const config = {
    port: num(process.env.GATEWAY_PORT, 3001),
    corsOrigin: (process.env.CORS_ORIGIN || '*').split(',').map(s => s.trim()).filter(Boolean),
    defaultIrcServer: process.env.IRC_SERVER || 'irc.nationchat.org',
    ircPort: num(process.env.IRC_PORT, 6667),
    ircPortSsl: num(process.env.IRC_PORT_SSL, 6697),
    useSsl: bool(process.env.IRC_USE_SSL),
    allowSelfSigned: bool(process.env.IRC_ALLOW_SELF_SIGNED),
    allowedServers: (process.env.ALLOWED_SERVERS || 'irc.nationchat.org,irc6.nationchat.org,newyork.nationchat.org,newyork6.nationchat.org,sanjose.nationchat.org,sanjose6.nationchat.org,nuremberg.nationchat.org,nuremberg6.nationchat.org')
        .split(',').map(s => s.trim()).filter(Boolean),
    maxRetries: num(process.env.IRC_MAX_RETRIES, 5),
    retryBaseMs: num(process.env.IRC_RETRY_BASE_MS, 2000),
    retryMaxMs: num(process.env.IRC_RETRY_MAX_MS, 30000),
    registrationTimeoutMs: num(process.env.IRC_REGISTRATION_TIMEOUT_MS, 20000),
    maxRapidDrops: num(process.env.IRC_MAX_RAPID_DROPS, 3), // strategic drops/min before auto-reconnect halts
    // Behind a reverse proxy every request arrives from the proxy's address,
    // so per-IP limits need the forwarded client address instead.
    trustProxy: bool(process.env.TRUST_PROXY),
    // Every web user reaches IRC from the gateway's single IP. Without these
    // caps one script opening hundreds of sockets would trip the network's
    // clone limit and get the gateway itself banned for everyone.
    maxConnPerIp: num(process.env.MAX_CONN_PER_IP, 5),
    maxTotalConn: num(process.env.MAX_TOTAL_CONN, 500),
    maxChannelsPerUser: num(process.env.MAX_CHANNELS_PER_USER, 30),
    // Background session grace period for mobile / PWA clients (15 minutes).
    // Keeps IRC connection alive when phone is locked or app is in background.
    sessionGraceMs: num(process.env.SESSION_GRACE_MS, 15 * 60 * 1000),
    // WEBIRC passes the real user IP to the IRC server so bans, clone limits
    // and DNSBL apply per user instead of to the gateway. Needs a matching
    // WEBIRC/cgiirc block on the IRC server. Disabled when no password is set.
    webircPassword: process.env.WEBIRC_PASSWORD || '',
    webircGateway: process.env.WEBIRC_GATEWAY || 'nationchat-web',
    // When the gateway runs next to an IRCd (same host / Docker network), dial
    // it directly instead of looping out through the public IP: the IRCd then
    // sees the trusted internal address rather than one external IP that
    // trips its clone limits.
    serverAliases: Object.fromEntries((process.env.IRC_SERVER_ALIASES || '')
        .split(',').map(s => s.trim()).filter(Boolean)
        .map(pair => pair.split('=').map(x => x.trim()))
        .filter(([from, to]) => from && to)),
    logFile: process.env.GATEWAY_LOG_FILE || path.join(__dirname, 'logs', 'gateway.log'),
    logMaxBytes: num(process.env.GATEWAY_LOG_MAX_MB, 20) * 1024 * 1024,
    // Abuse protection. Message/command limits are per socket; connect
    // attempts are limited per IP because a new socket resets per-socket state.
    rateLimits: {
        joinsPerMinute: num(process.env.RATE_JOIN_PER_MINUTE, 4),
        joinsPerMinutePerIp: num(process.env.RATE_JOIN_PER_MINUTE_PER_IP, 12),
        messagesPer10s: num(process.env.RATE_MESSAGE_PER_10S, 10),
        commandsPer10s: num(process.env.RATE_COMMAND_PER_10S, 15),
    },
    // Automation & Provisioning (X Account & BNC)
    automationSecret: process.env.AUTOMATION_SECRET || '',
    pg: {
        host: process.env.PG_HOST || '10.0.7.2',
        port: num(process.env.PG_PORT, 5432),
        user: process.env.PG_USER || 'gnuworld',
        password: process.env.PG_PASSWORD || '',
        database: process.env.PG_DATABASE || 'cservice',
    },
    znc: {
        host: process.env.ZNC_HOST || '10.0.7.1',
        port: num(process.env.ZNC_PORT, 4321),
        user: process.env.ZNC_USER || 'nationbnc',
        password: process.env.ZNC_PASSWORD || '',
        spoolDir: process.env.ZNC_SPOOL_DIR || '/var/spool/nationchat',
    },
    // Abuse limits for the public BNC request form.
    bnc: {
        minXAccountAgeDays: num(process.env.BNC_MIN_X_AGE_DAYS, 7),
        maxPerXAccount: num(process.env.BNC_MAX_PER_X_ACCOUNT, 1),
        maxPerEmail: num(process.env.BNC_MAX_PER_EMAIL, 1),
        maxRequestsPerIpPerDay: num(process.env.BNC_MAX_REQUESTS_PER_IP_DAY, 3),
        disposableDomainsFile: process.env.BNC_DISPOSABLE_DOMAINS_FILE || path.join(__dirname, 'disposable_domains.txt'),
    },
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const nowStamp = () => new Date().toISOString().replace('T', ' ').slice(0, 19);

const LOG_FILE = config.logFile;
try { fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true, mode: 0o700 }); } catch (_) { /* noop */ }

// Central gateway logger. Writes to stdout AND appends to the log file so
// `npm run chatlog` (tail -f) shows the live gateway story during remote
// debugging. The file is created owner-only (it holds nicks and IPs) and is
// never given message content.
const log = (ctx, ...args) => {
    const line = [nowStamp(), `[${ctx}]`, ...args].join(' ');
    try {
        console.log(line);
        // Async append — appendFileSync on every message blocks the event loop.
        fs.appendFile(LOG_FILE, line + '\n', { mode: 0o600 }, () => { /* logging must never crash the gateway */ });
    } catch (_) { /* logging must never crash the gateway */ }
};

// Size-based rotation so a long-running gateway cannot fill the disk. Keeps
// one previous file (.1); anything older is discarded.
const logRotator = setInterval(() => {
    fs.stat(LOG_FILE, (err, st) => {
        if (err || st.size < config.logMaxBytes) return;
        fs.rename(LOG_FILE, `${LOG_FILE}.1`, () => { /* noop */ });
    });
}, 5 * 60 * 1000);
logRotator.unref();

// Resolve the real client address. With TRUST_PROXY the proxy (nginx) appends
// the address it saw to X-Forwarded-For, so the RIGHTMOST entry is the one
// the proxy vouches for; leftmost entries are client-supplied and spoofable.
const normalizeIp = (ip) => String(ip || 'unknown').replace(/^::ffff:/, '');
const clientIpFromHeaders = (headers, remoteAddress) => {
    if (config.trustProxy) {
        const xff = headers && headers['x-forwarded-for'];
        if (xff) {
            const parts = String(xff).split(',').map(s => s.trim()).filter(Boolean);
            if (parts.length) return normalizeIp(parts[parts.length - 1]);
        }
    }
    return normalizeIp(remoteAddress);
};

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Build a ban mask from a user-supplied nick or mask. If they already passed
// a full/partial mask (contains ! or @) use it as-is — appending `!*@*` to a
// full mask would produce a garbage ban like `nick!user@host!*@*`.
const banMask = (target) => {
    const t = stripIrcControl(target);
    return (t.includes('!') || t.includes('@')) ? t : `${t}!*@*`;
};

// Fun, lighthearted QUIT messages sent to the IRC network when a web user
// leaves (refresh, disconnect, or the bridge dies). Rotates so we never repeat
// the same line back-to-back. Kept in English — the network chat is English.
const QUIT_MESSAGES = [
    'Leaving via NationCHAT WebChat — see you on the other side!',
    'NationCHAT WebChat — the refresh button called, BRB!',
    'NationCHAT WebChat — my tab just took a nap, back shortly!',
    'Signed off from NationCHAT WebChat. Stay quirky, friends!',
    'Off the NationCHAT WebChat grid — catch you in #NationCHAT soon!',
    'NationCHAT WebChat bridge closing — it was a blast chatting!',
    'NationCHAT WebChat — poof, gone in a puff of bytes!',
    'NationCHAT WebChat — logging off to touch some grass.',
    'Closed the NationCHAT WebChat tab. Back with snacks shortly!',
    'NationCHAT WebChat — see you on the flip side, folks!',
    'Leaving NationCHAT WebChat — faded like a bad memory buffer.',
    'NationCHAT WebChat — talk later, after I caffeinate!',
];
let lastQuitIdx = -1;
const randomQuitMessage = () => {
    let idx;
    do { idx = Math.floor(Math.random() * QUIT_MESSAGES.length); }
    while (QUIT_MESSAGES.length > 1 && idx === lastQuitIdx);
    lastQuitIdx = idx;
    return QUIT_MESSAGES[idx];
};

const validateNick = (nick) => {
    if (typeof nick !== 'string') return false;
    if (nick.length < 1 || nick.length > 30) return false;
    if (!/^[A-Za-z\[\]\\`_^{|}][A-Za-z0-9\[\]\\`_^{|}-]*$/.test(nick)) return false; // RFC 2812: no leading digit or dash
    return true;
};

// irc-framework only sanitizes PRIVMSG/NOTICE bodies — targets, channel names
// and command args are written to the socket as-is. Strip protocol control
// chars so a crafted value can't inject extra IRC commands (CRLF injection).
const stripIrcControl = (v) => String(v).replace(/[\r\n\0]+/g, ' ');

const normalizeChannel = (chan) => {
    if (typeof chan !== 'string') return '#NationCHAT';
    let c = stripIrcControl(chan.trim());
    if (!c) c = '#NationCHAT';
    if (!c.startsWith('#') && !c.startsWith('&')) c = `#${c}`;
    return c.slice(0, 64);
};

// Sanitize a client-supplied args array: strings get control-stripped,
// everything else is dropped. Prevents null/objects from crashing helpers.
const sanitizeArgs = (args) =>
    Array.isArray(args)
        ? args.filter(a => typeof a === 'string').map(stripIrcControl)
        : [];

// Close an irc-framework client. The library has no disconnect() method (the
// old calls threw inside try/catch and silently left sockets open); quit()
// writes QUIT and then ends the socket, and also works mid-connect.
const closeClient = (client, message) => {
    if (!client) return;
    try { client.quit(message); } catch (_) { /* noop */ }
};

// Classify server ERROR lines so the client sees real reasons.
const classifyError = (errText) => {
    if (!errText) return { kind: 'unknown', retryable: true };
    const t = errText.toLowerCase();
    if (t.includes('throttl') || t.includes('too fast')) return { kind: 'throttled', retryable: true };
    if (t.includes('too many')) return { kind: 'too_many', retryable: true };
    if (t.includes('banned') || t.includes('k-lined') || t.includes('kline') || t.includes('g-line') || t.includes('k-line')) return { kind: 'banned', retryable: false };
    if (t.includes('killed') || t.includes('closing link')) return { kind: 'killed', retryable: false };
    if (t.includes('in use') || t.includes('register')) return { kind: 'registration', retryable: true };
    return { kind: 'unknown', retryable: true };
};

const humanizeError = (err, kind) => {
    switch (kind) {
        case 'throttled': return 'The network is throttling rapid reconnects from this IP. Retrying with backoff...';
        case 'too_many': return 'Too many connections from this IP right now. Queuing a retry...';
        case 'banned': return 'This client host is banned by the network. Connection denied.';
        case 'registration': return `Registration rejected (${err}). Retrying...`;
        default: return `Connection failed: ${err || 'unknown reason'}. Retrying...`;
    }
};

// ---------------------------------------------------------------------------
// IRCConnection — one bridge per web client, with retry & backoff
// ---------------------------------------------------------------------------

class IRCConnection {
    constructor(payload, socket, ioState) {
        this.payload = payload;        // { nick, channel, server, sessionToken, ip }
        this.sessionToken = payload.sessionToken || crypto.randomBytes(16).toString('hex');
        this.socket = socket;
        this.ioState = ioState;        // shared counters/registry
        this.client = null;
        this.isRegistered = false;
        this.attempt = 0;
        this.destroyed = false;
        this.detached = false;
        this.detachedAt = null;
        this.detachTimer = null;
        this.isExplicitLogout = false;
        this.backlog = [];
        this.channelTopics = new Map(); // channel -> { topic, nick }
        this.channelUsers = new Map();  // channel -> users array
        this.retryTimer = null;
        this.regTimer = null;
        this.stopRetrying = false;
        this.activeRetry = false;      // guards against duplicate retry timers
        this.dropTimes = [];           // timestamps of recent mid-session drops (circuit breaker)
        this.joinedChannels = new Set();
        // Channels to join on first registration. After a gateway restart the
        // browser reconnects and sends every channel it still has open.
        this.initialChannels = Array.isArray(payload.channels) && payload.channels.length
            ? payload.channels
            : [normalizeChannel(payload.channel)];
        this.activeChannelValue = null;
        this.listBuffer = [];           // accumulates batched LIST results

        log('irc', `new connection for ${payload.nick} -> ${payload.channel || '(default)'} [session ${this.sessionToken.slice(0, 8)}]`);

        this.targetServer = config.allowedServers.includes(payload.server)
            ? payload.server
            : config.defaultIrcServer;
    }

    // Safe emitter: forwards to active socket, or buffers in backlog if detached
    emit(event, data) {
        if (this.socket && !this.detached) {
            try { this.socket.emit(event, data); } catch (_) { /* socket dropped */ }
        } else {
            if (!this.backlog) this.backlog = [];
            if (['message', 'channel event', 'topic', 'status_update'].includes(event)) {
                if (this.backlog.length < 200) {
                    this.backlog.push({ event, data, timestamp: Date.now() });
                }
            }
        }
    }

    detach() {
        if (this.destroyed) return;
        this.detached = true;
        this.detachedAt = Date.now();
        this.socket = null;
        if (this.detachTimer) clearTimeout(this.detachTimer);

        const currentNick = (this.client && this.client.user && this.client.user.nick) || this.payload.nick;
        const graceSec = Math.round(config.sessionGraceMs / 1000);
        log('irc', `session detached for ${currentNick} (${this.sessionToken.slice(0, 8)}). Starting ${graceSec}s grace timer.`);

        this.detachTimer = setTimeout(() => {
            if (this.detached && !this.destroyed) {
                log('irc', `session grace period expired for ${currentNick} (${this.sessionToken.slice(0, 8)}) — tearing down`);
                this.destroy();
                if (this.sessionToken && this.ioState.sessions) {
                    this.ioState.sessions.delete(this.sessionToken);
                }
            }
        }, config.sessionGraceMs);
    }

    attach(newSocket) {
        if (this.destroyed) return;
        if (this.detachTimer) {
            clearTimeout(this.detachTimer);
            this.detachTimer = null;
        }
        this.detached = false;
        this.detachedAt = null;
        this.socket = newSocket;

        const currentNick = (this.client && this.client.user && this.client.user.nick) || this.payload.nick;
        log('irc', `session re-attached for ${currentNick} (${this.sessionToken.slice(0, 8)}) to socket ${newSocket.id}`);

        const channelsArr = Array.from(this.joinedChannels);
        const topics = {};
        for (const [ch, top] of this.channelTopics.entries()) {
            topics[ch] = top;
        }

        newSocket.emit('session_resumed', {
            sessionToken: this.sessionToken,
            nick: currentNick,
            server: this.targetServer,
            channels: channelsArr,
            topics,
            backlog: this.backlog || [],
        });

        newSocket.emit('status', {
            connected: true,
            resumed: true,
            message: `Reconnected to session on ${this.targetServer}.`,
            server: this.targetServer,
        });

        for (const chan of channelsArr) {
            newSocket.emit('joined', { channel: chan });
            const users = this.channelUsers.get(chan);
            if (users) {
                newSocket.emit('userlist', { channel: chan, users });
            }
            const top = this.channelTopics.get(chan);
            if (top) {
                newSocket.emit('topic', { channel: chan, topic: top.topic, nick: top.nick });
            }
        }

        this.backlog = [];
    }

    // ----- lifecycle -----
    connect() {
        if (this.destroyed) return;

        this.activeRetry = false;      // we are actively attempting now
        this.isRegistered = false;
        this.attempt += 1;
        // NOTE: dropTimes is deliberately NOT reset here. The circuit breaker
        // counts mid-session drops across reconnects within a 60s window; a
        // reset per attempt would make it impossible to ever trip.
        this.ioState.activeConnections += 1;

        this.payload.nick = this.payload.nick || `NCUser${Math.floor(Math.random() * 9999)}`;
        const port = config.useSsl ? config.ircPortSsl : config.ircPort;
        log('irc', `connect (attempt ${this.attempt}) ${this.payload.nick} -> ${this.targetServer}:${port} [socket ${this.socket.id}]`);
        this.sendStatus(`Connecting to ${this.targetServer}:${port} (attempt ${this.attempt})...`);
        this.sendStatus('Looking up your hostname...');

        const client = new IrcClientFactory.Client();
        this.client = client;

        const dialHost = config.serverAliases[this.targetServer] || this.targetServer;
        client.connect({
            host: dialHost,
            port,
            nick: this.payload.nick,
            username: 'NationWeb',
            gecos: 'NationCHAT Web Client',
            encoding: 'utf8',
            auto_reconnect: false,          // we drive retries with our own backoff
            enable_chghost: true,
            version: 'NationCHAT-Web/1.0',
            webirc: config.webircPassword ? {
                password: config.webircPassword,
                username: config.webircGateway,
                hostname: this.payload.ip,
                address: this.payload.ip,
                options: { secure: true },
            } : undefined,
            tls: config.useSsl ? {
                servername: this.targetServer,
                rejectUnauthorized: !config.allowSelfSigned,
            } : undefined,
        });

        this.attachEvents(client);

        // Guard against a server that accepts TCP but never completes
        // registration (e.g. stalled DNS/hostname lookup).
        this.regTimer = setTimeout(() => {
            if (!this.isRegistered && !this.destroyed) {
                this.failAndRetry('registration', 'Registration timed out. The server did not complete the handshake.');
            }
        }, config.registrationTimeoutMs);
    }

    attachEvents(client) {
        // A replaced client (retry, reconnect, destroy) can still fire late
        // events. Without this guard a stale 'socket close' would tear down
        // the NEW attempt, and stale messages would reach the browser.
        const on = (event, handler) => client.on(event, (...args) => {
            if (client !== this.client) return;
            handler(...args);
        });

        client.on('socket close', () => {
            // Count every real socket, current or stale, so the gauge stays accurate.
            this.ioState.activeConnections -= 1;
            if (client !== this.client) return;
            log('irc', `socket closed for ${this.payload.nick} (registered=${this.isRegistered}, destroyed=${this.destroyed})`);
            if (this.isRegistered) {
                // Established connection dropped mid-session. Do NOT kill the
                // whole bridge — retry with backoff and rejoin our channels.
                // But if the server keeps dropping us, stop auto-hammering so
                // we don't look like a cloner and get IP-blocked.
                this.dropTimes.push(Date.now());
                this.dropTimes = this.dropTimes.filter(t => Date.now() - t <= 60000);
                if (this.dropTimes.length >= config.maxRapidDrops) {
                    log('irc', `circuit breaker: ${this.dropTimes.length} drops in 60s for ${this.payload.nick} — stopping auto-reconnect`);
                    this.emit('status', {
                        connected: false,
                        message: 'The server keeps dropping your connection. This is usually a network policy/kill against your nickname or IP — Retry now or try a different nickname.',
                    });
                    this.emit('error', { message: 'Connection is being repeatedly dropped by the server.' });
                    this.stopRetrying = true;
                    this.destroy();
                    return;
                }
                this.emit('status', { connected: false, message: 'Disconnected from server. Reconnecting...' });
                this.scheduleReconnect('connection dropped');
            } else {
                // Never finished registering — treat as a failed attempt.
                this.failAndRetry('close', 'Connection closed before registration.');
            }
        });

        on('socket error', (err) => {
            if (this.destroyed) return;
            log('irc', `socket error for ${this.payload.nick}: ${err && (err.message || err.code || err)}`);
            this.sendStatus(`Network error: ${err.message || err.code || 'unknown'}`);
        });

        on('socket connected', () => {
            if (this.destroyed) return;
            log('irc', `socket connected (${this.payload.nick} -> ${this.targetServer})`);
            this.sendStatus(`Connected to ${this.targetServer}. Socket established.`);
            this.sendStatus('Checking hostname / ident...');
            this.sendStatus(`Sending NICK ${this.payload.nick} and USER...`);
        });

        on('error', (err) => {
            console.error(`[IRC] error for ${this.payload.nick}:`, err && (err.message || err));
        });

        on('raw', (event) => this.onRaw(event.line));
        on('nick in use', () => {
            const n = this.payload.nick;
            if (n.length >= 29) {
                // Nickname is at the 30-char limit: appending "_" would loop
                // forever (it returns itself). Jump to a fresh pair instead.
                const alt = `NCUser${Math.floor(Math.random() * 90000 + 10000)}`;
                log('irc', `nick exhausted for ${n}, switching to ${alt}`);
                this.sendStatus(`Nickname "${n}" is unavailable. Switching to "${alt}"...`);
                this.payload.nick = alt;
                if (this.client && typeof this.client.changeNick === 'function') this.client.changeNick(alt);
                return;
            }
            const alt = `${n}_`;
            log('irc', `nick in use for ${n}, trying ${alt}`);
            this.sendStatus(`Nickname "${n}" is in use. Trying "${alt}"...`);
            this.payload.nick = alt;
            if (this.client && typeof this.client.changeNick === 'function') this.client.changeNick(alt);
        });

        // --- IRC -> Web ---
        on('registered', async () => {
            clearTimeout(this.regTimer);
            this.isRegistered = true;
            this.attempt = 0; // reset backoff on success
            log('irc', `registered ${this.payload.nick} on ${this.targetServer} [socket ${this.socket ? this.socket.id : 'detached'}]`);
            this.ioState.registered += 1;

            this.emit('status', { connected: true, message: `Connected to ${this.targetServer}.`, server: this.targetServer });
            this.emit('session_created', {
                sessionToken: this.sessionToken,
                nick: this.payload.nick,
                server: this.targetServer,
            });

            // Give the web client a moment to set up its UI, then settle on a
            // unique nick for any future nick-in-use recoveries.
            await sleep(100);
            const nick = this.client.user && this.client.user.nick;
            if (nick) this.payload.nick = nick;

            // Rejoin any channels we were part of (reconnect after a drop), else join the default one.
            // (joinedChannels is filled by our own JOIN echoes, so it only
            // holds channels the server actually accepted.)
            const channelsToJoin = this.joinedChannels.size > 0
                ? Array.from(this.joinedChannels)
                : this.initialChannels;
            for (const chan of channelsToJoin) this.client.join(chan);
        });

        on('join', (event) => {
            if (this.isRegistered && this.client.user && event.nick === this.client.user.nick) {
                this.joinedChannels.add(event.channel);
                this.emit('joined', { channel: event.channel });
            }
            this.emit('channel event', {
                type: 'join', nick: event.nick, channel: event.channel, timestamp: Date.now(),
            });
        });

        on('part', (event) => {
            if (this.isRegistered && this.client.user && event.nick === this.client.user.nick) {
                this.joinedChannels.delete(event.channel);
            }
            this.emit('channel event', {
                type: 'part', nick: event.nick, channel: event.channel, message: event.message, timestamp: Date.now(),
            });
        });

        on('kick', (event) => {
            // event: { nick (by), kicked, channel, reason }
            const myNick = (this.client && this.client.user && this.client.user.nick) || this.payload.nick;
            if (event.kicked === myNick) {
                this.joinedChannels.delete(event.channel);
            }
            this.emit('channel event', {
                type: 'kick', nick: event.nick, kicked: event.kicked, channel: event.channel,
                text: `${event.kicked} was kicked by ${event.nick} (${event.reason || 'no reason'})`,
                message: event.reason, timestamp: Date.now(),
            });
        });

        on('channel list', (channels) => {
            // irc-framework batches RPL_LIST results into 'channel list'
            // events (every 50 channels) and finishes with 'channel list end'.
            // Payload keys: { channel, num_users, topic }
            this.listBuffer = this.listBuffer.concat((channels || []).map(c => ({
                name: c.channel,
                count: c.num_users,
                topic: c.topic || '',
            })));
        });

        const finishChannelList = () => {
            if (this.pendingListTimeout) { clearTimeout(this.pendingListTimeout); this.pendingListTimeout = null; }
            this.emit('channellist', { channels: this.listBuffer });
            this.listBuffer = [];
        };
        on('channel list end', finishChannelList);
        // Some networks send numerics without RPL_LISTSTART/END bookkeeping —
        // keep legacy support just in case.
        on('list', (event) => {
            this.listBuffer = (event.channels || []).map(c => ({
                name: c.name ?? c.channel,
                count: c.count ?? c.num_users ?? 0,
                topic: c.topic || '',
            }));
            finishChannelList();
        });

        on('quit', (event) => {
            this.emit('channel event', {
                type: 'quit', nick: event.nick, message: event.message, timestamp: Date.now(),
            });
        });

        on('userlist', (event) => {
            this.channelUsers.set(event.channel, event.users);
            this.emit('userlist', { channel: event.channel, users: event.users });
        });

        on('topic', (event) => {
            this.channelTopics.set(event.channel, { topic: event.topic, nick: event.nick });
            this.emit('topic', { channel: event.channel, topic: event.topic, nick: event.nick });
        });

        on('nick', (event) => {
            if (event.nick === this.payload.nick) this.payload.nick = event.new_nick;
            this.emit('channel event', {
                type: 'nick', oldNick: event.nick, newNick: event.new_nick, timestamp: Date.now(),
            });
        });

        on('mode', (event) => {
            const modeString = event.modes.map(m => `${m.mode} ${m.param || ''}`).join(' ').trim();
            this.emit('channel event', {
                type: 'mode', nick: event.nick, channel: event.target,
                text: `sets mode: ${modeString}`, modes: event.modes, timestamp: Date.now(),
            });
        });

        on('whois', (event) => {
            const formatIdle = (seconds) => {
                if (!seconds) return '0secs';
                const d = Math.floor(seconds / (3600 * 24));
                const h = Math.floor((seconds % (3600 * 24)) / 3600);
                const m = Math.floor((seconds % 3600) / 60);
                const s = Math.floor(seconds % 60);
                const parts = [];
                if (d > 0) parts.push(`${d}days`);
                if (h > 0) parts.push(`${h}hrs`);
                if (m > 0) parts.push(`${m}mins`);
                parts.push(`${s}secs`);
                return parts.join(' ');
            };

            // Structured payload for the whois popup in the webchat.
            // The popup is the only place whois info is rendered — the
            // channel/status windows should not get WHOIS noise injected.
            this.emit('whois_info', {
                nick: event.nick,
                ident: event.ident || '',
                hostname: event.hostname || '',
                realName: event.real_name || '',
                channels: event.channels || '',
                server: event.server || '',
                serverInfo: event.server_info || '',
                idle: event.idle != null ? String(event.idle) : '',
                idleHuman: event.idle != null ? formatIdle(parseInt(event.idle, 10) || 0) : '',
                logon: event.logon != null ? String(event.logon) : '',
                away: event.away || '',
                operator: event.operator || '',
                bot: event.bot || '',
                error: event.error || '',
            });
        });

        on('notice', (event) => {
            this.emit('message', {
                user: event.nick || 'System',
                nick: event.nick || 'System',
                type: 'notice',
                text: `[NOTICE] ${event.message}`,
                target: event.target,
                isSystem: true,
                timestamp: Date.now(),
            });
        });

        on('message', (event) => {
            if (event.type === 'privmsg') {
                this.emit('message', {
                    user: event.nick,
                    nick: event.nick,
                    type: 'privmsg',
                    text: event.message,
                    target: event.target,
                    isSystem: false,
                    isMe: false,
                    timestamp: Date.now(),
                });
            }
        });

        on('irc error', (event) => {
            log('irc', `IRC error for ${this.payload.nick}: ${event.error} on ${event.channel || event.command || ''} (${event.reason || ''})`);
            const errText = event.reason || event.error || 'IRC error';
            this.sendStatus(`[ERROR] ${event.channel ? event.channel + ': ' : ''}${errText}`);
            this.emit('channel event', {
                type: 'error',
                channel: event.channel,
                text: errText,
                error: event.error,
                timestamp: Date.now()
            });
        });
    }

    onRaw(line) {
        if (!line) return;

        // Connection-numeric & error stream -> give the web client a real IRC feel
        // (welcome, your host, created, lusers, full MOTD, channel join errors, etc.)
        const m = line.match(/^:(\S+)\s+(\d{3})\s/);
        if (m && !this.destroyed && !this.stopRetrying) {
            const code = m[2];
            if (CONNECT_INFO_CODES.has(code) || code.startsWith('4') || code.startsWith('5')) {
                const parts = line.split(' ');
                const idx = line.indexOf(' :');
                let rawText = idx >= 0 ? line.slice(idx + 2) : '';
                let text = formatNumeric(code, parts, rawText);
                if (!text) text = rawText || parts.slice(3).join(' ');
                // 375 MOTD start & 376 end carry a "- <server> Message of the day -" banner
                if (code === '375' && text.startsWith('- ')) text = `— ${text.slice(2)}`;
                if (text) {
                    this.emit('status_update', { text: `[${code}] ${text}` });
                    // If channel error numeric (471, 473, 474, 475, 477), notify channel event
                    if (['471', '472', '473', '474', '475', '476', '477'].includes(code)) {
                        const chan = parts[3];
                        this.emit('channel event', {
                            type: 'error',
                            channel: chan,
                            text: text,
                            code: code,
                            timestamp: Date.now()
                        });
                    }
                    return;
                }
            }
        }

        if (!line.startsWith('ERROR')) return;
        const errText = line.slice(6).trim();
        const { kind, retryable } = classifyError(errText);
        log('irc', `ERROR from server for ${this.payload.nick}: ${errText} (kind=${kind}, retryable=${retryable})`);
        if (!retryable) {
            this.emit('status', { connected: false, message: `Connection denied: ${errText}` });
            this.emit('error', { message: `Connection denied: ${errText}` });
            this.stopRetrying = true;
            this.destroy();
            return;
        }
        this.failAndRetry(kind, errText);
    }

    // ----- retry with exponential backoff + jitter -----
    failAndRetry(kind, reason) {
        clearTimeout(this.regTimer);
        if (this.destroyed || this.stopRetrying) return;
        if (this.isRegistered) return;
        if (this.activeRetry) return; // a retry is already scheduled

        if (this.client) {
            const stale = this.client;
            this.client = null;   // detach first so its late events are ignored
            closeClient(stale);
        }

        if (this.attempt > config.maxRetries) {
            log('irc', `giving up for ${this.payload.nick} after ${this.attempt} attempts`);
            this.emit('status', { connected: false, message: 'Could not connect after multiple attempts. Please try again later.' });
            this.emit('error', { message: 'Connection failed after retries. Try again later.' });
            this.destroy();
            return;
        }

        // Exponential backoff with jitter (+/-25%) to avoid thundering herd.
        const raw = config.retryBaseMs * Math.pow(2, this.attempt - 1);
        const delay = clamp(Math.round(raw * (0.75 + Math.random() * 0.5)), config.retryBaseMs, config.retryMaxMs);

        this.activeRetry = true;
        log('irc', `retry in ${delay}ms for ${this.payload.nick} (kind=${kind}, attempt=${this.attempt})`);
        this.sendStatus(`${humanizeError(reason, kind)} Retrying in ${Math.round(delay / 1000)}s...`);

        this.retryTimer = setTimeout(() => this.connect(), delay);
    }

    // Reconnect a previously-registered session after a mid-session drop.
    // Re-joins the channels we were in before the drop.
    scheduleReconnect(reason) {
        clearTimeout(this.regTimer);
        if (this.destroyed || this.stopRetrying) return;
        if (this.activeRetry) {
            log('irc', `reconnect already scheduled for ${this.payload.nick} (${reason})`);
            return;
        }

        const hadChannels = Array.from(this.joinedChannels);

        if (this.client) {
            const stale = this.client;
            this.client = null;   // detach first so its late events are ignored
            closeClient(stale);
        }
        this.isRegistered = false;

        if (this.attempt > config.maxRetries) {
            log('irc', `reconnect gave up for ${this.payload.nick} after ${this.attempt} attempts`);
            this.emit('status', { connected: false, message: 'Could not reconnect after multiple attempts. Please try again later.' });
            this.emit('error', { message: 'Connection lost and could not be restored.' });
            this.destroy();
            return;
        }

        const raw = config.retryBaseMs * Math.pow(2, this.attempt - 1);
        const delay = clamp(Math.round(raw * (0.75 + Math.random() * 0.5)), config.retryBaseMs, config.retryMaxMs);

        this.activeRetry = true;
        log('irc', `reconnect scheduled in ${delay}ms for ${this.payload.nick} (${reason}, channels=${hadChannels.length})`);
        this.sendStatus(`Connection dropped (${reason}). Reconnecting in ${Math.round(delay / 1000)}s...`);

        this.retryTimer = setTimeout(() => this.connect(), delay);
    }

    sendStatus(text) {
        log('irc', `status [${this.payload.nick}]: ${text}`);
        this.emit('status_update', { text });
    }

    // ----- web -> IRC commands -----
    say(target, message) {
        if (this.client && this.isRegistered) this.client.say(target, message);
    }
    join(channel) {
        if (!this.client) return;
        if (this.joinedChannels.size >= config.maxChannelsPerUser) {
            this.sendStatus(`Channel limit reached (${config.maxChannelsPerUser}). Leave a channel before joining another.`);
            return;
        }
        this.client.join(normalizeChannel(channel));
    }
    part(channel) {
        if (this.client) this.client.part(channel);
    }
    changeNick(newNick) {
        // payload.nick follows the server's confirmation (see the 'nick'
        // handler), so a rejected change does not desync our idea of the nick.
        if (this.client) this.client.changeNick(newNick);
    }
    runCommand(command, args = []) {
        if (!this.client) return;
        if (!Array.isArray(args)) args = [];
        const join = (a) => (Array.isArray(a) ? a.join(' ') : String(a ?? '')).trim();
        switch ((command || '').toLowerCase()) {
            case 'whois':
                if (args[0]) this.client.whois(args[0]);
                break;
            case 'notice':
                if (args.length >= 2) this.client.notice(stripIrcControl(args[0]), args.slice(1).join(' '));
                break;
            case 'raw':
                this.client.raw(join(args));
                break;
            case 'mode':
                if (args[0]) this.client.mode(stripIrcControl(args[0]), join(args.slice(1)));
                break;
            case 'kick':
                // /kick <nick> [reason]
                if (args[0] && this.activeChannelValue) {
                    const chan = this.activeChannelValue;
                    this.client.raw(`KICK ${chan} ${stripIrcControl(args[0])} :${join(args.slice(1)) || this.payload.nick}`);
                }
                break;
            case 'ban':
                // /ban <mask> (applies to active channel)
                if (args[0] && this.activeChannelValue) {
                    this.client.mode(this.activeChannelValue, `+b ${banMask(args[0])}`);
                }
                break;
            case 'kickban':
                // /kickban <nick> [reason]
                if (args[0] && this.activeChannelValue) {
                    const chan = this.activeChannelValue;
                    this.client.mode(chan, `+b ${banMask(args[0])}`);
                    this.client.raw(`KICK ${chan} ${stripIrcControl(args[0])} :${join(args.slice(1)) || 'kickban'}`);
                }
                break;
            case 'topic':
                // /topic [text]
                if (this.activeChannelValue) {
                    if (args.length === 0) {
                        this.client.raw(`TOPIC ${this.activeChannelValue}`);
                    } else {
                        this.client.raw(`TOPIC ${this.activeChannelValue} :${join(args)}`);
                    }
                }
                break;
            case 'invite':
                // irc-framework signature: invite(channel, nick)
                if (args[0]) this.client.invite(this.activeChannelValue || stripIrcControl(args[1]), stripIrcControl(args[0]));
                break;
            case 'away':
                this.client.raw(`AWAY :${join(args) || 'away'}`);
                break;
            case 'back':
                this.client.raw('AWAY');
                break;
            case 'op':   // /op nick  -> +o
                if (args[0] && this.activeChannelValue) this.client.mode(this.activeChannelValue, `+o ${stripIrcControl(args[0])}`);
                break;
            case 'deop':
                if (args[0] && this.activeChannelValue) this.client.mode(this.activeChannelValue, `-o ${stripIrcControl(args[0])}`);
                break;
            case 'voice':
                if (args[0] && this.activeChannelValue) this.client.mode(this.activeChannelValue, `+v ${stripIrcControl(args[0])}`);
                break;
            case 'devoice':
                if (args[0] && this.activeChannelValue) this.client.mode(this.activeChannelValue, `-v ${stripIrcControl(args[0])}`);
                break;
            case 'ping':
            case 'version':
            case 'time':
            case 'finger':
                // CTCP requests: /ping <nick>
                if (args[0]) this.client.ctcpRequest(stripIrcControl(args[0]), command.toUpperCase());
                break;
            case 'ctcp':
                // /ctcp <nick> <type> [params]
                if (args.length >= 2) this.client.ctcpRequest(stripIrcControl(args[0]), stripIrcControl(args[1]).toUpperCase());
                break;
            default:
                break;
        }
    }

    destroy() {
        this.destroyed = true;
        clearTimeout(this.regTimer);
        clearTimeout(this.retryTimer);
        if (this.detachTimer) { clearTimeout(this.detachTimer); this.detachTimer = null; }
        if (this.pendingListTimeout) { clearTimeout(this.pendingListTimeout); this.pendingListTimeout = null; }
        if (this.sessionToken && this.ioState && this.ioState.sessions) {
            this.ioState.sessions.delete(this.sessionToken);
        }
        log('irc', `destroy ${this.payload.nick} (channels=${this.joinedChannels.size})`);
        if (this.client) {
            const stale = this.client;
            this.client = null;
            closeClient(stale, randomQuitMessage());
        }
    }
}

// ---------------------------------------------------------------------------
// App + Socket.IO
// ---------------------------------------------------------------------------

const app = express();
// Makes req.ip honour X-Forwarded-For from exactly one proxy hop (nginx).
if (config.trustProxy) app.set('trust proxy', 1);
const server = http.createServer(app);

// CORS for the plain HTTP endpoints (/health, /probe). Socket.IO has its own
// CORS config; without this, browser fetches from the site origin are blocked.
app.use(cors({
    origin: config.corsOrigin.includes('*') ? '*' : config.corsOrigin,
    methods: ['GET', 'POST'],
}));
app.use(express.json());

const io = new Server(server, {
    cors: {
        origin: config.corsOrigin.includes('*') ? '*' : config.corsOrigin,
        methods: ['GET', 'POST'],
    },
    // IRC lines are capped at 512 bytes; the 1MB default only gives an
    // attacker room to push large frames at the parser.
    maxHttpBufferSize: 16 * 1024,
    // Browsers do not apply CORS to WebSocket connections, so the cors option
    // alone would let any website open webchat sessions through us from its
    // visitors' browsers. Check the Origin header on every handshake.
    allowRequest: (req, callback) => {
        if (config.corsOrigin.includes('*')) return callback(null, true);
        const origin = req.headers.origin;
        const ok = typeof origin === 'string' && config.corsOrigin.includes(origin);
        if (!ok) log('security', `rejected handshake from origin "${stripIrcControl(origin || '(none)').slice(0, 80)}"`);
        callback(ok ? null : 'origin not allowed', ok);
    },
    // Keep-alive tuning for proxies / LB timeouts
    pingTimeout: 25000,
    pingInterval: 12000,
});

// Shared runtime stats
const ioState = {
    activeConnections: 0,
    registered: 0,
    sockets: new Map(),  // socket.id -> IRCConnection
    sessions: new Map(), // sessionToken -> IRCConnection
    perIp: new Map(),    // client IP -> open web sockets
};

// Simple fixed-window limiter keyed by socket id or IP
function makeLimiter(limit, windowMs) {
    const buckets = new Map();
    // Periodically prune expired entries so long-running gateways don't leak
    // memory for every socket.id that ever connected.
    const sweeper = setInterval(() => {
        const now = Date.now();
        for (const [key, bucket] of buckets) {
            if (now - bucket.resetAt >= windowMs) buckets.delete(key);
        }
    }, Math.max(windowMs, 60000));
    sweeper.unref();
    return (key) => {
        const now = Date.now();
        const prev = buckets.get(key);
        if (!prev || now - prev.resetAt >= windowMs) {
            buckets.set(key, { count: 1, resetAt: now });
            return true;
        }
        prev.count += 1;
        if (prev.count > limit) return false;
        return true;
    };
}
const joinLimiter = makeLimiter(config.rateLimits.joinsPerMinute, 60000);
const ipJoinLimiter = makeLimiter(config.rateLimits.joinsPerMinutePerIp, 60000);
const msgLimiter = makeLimiter(config.rateLimits.messagesPer10s, 10000);
const cmdLimiter = makeLimiter(config.rateLimits.commandsPer10s, 10000);

// Wrap socket handlers: an exception thrown inside a listener would otherwise
// bubble up as an uncaughtException and take the whole gateway (and every
// user's IRC bridge) down. Log and keep serving instead.
const safe = (socket, label, fn) => (...args) => {
    try {
        fn(...args);
    } catch (err) {
        log('web', `handler error in '${label}': ${err && err.stack || err}`);
        try { socket.emit('error', { message: 'Internal gateway error.' }); } catch (_) { /* noop */ }
    }
};

// Connection gate: runs before 'connection', so a rejected client gets a
// connect_error with this message and never holds a slot.
io.use((socket, next) => {
    const ip = clientIpFromHeaders(socket.handshake.headers, socket.handshake.address);
    socket.data.ip = ip;
    if (ioState.sockets.size >= config.maxTotalConn) {
        log('web', `rejecting ${ip}: gateway full (${ioState.sockets.size})`);
        return next(new Error('The webchat is full right now. Please try again in a few minutes.'));
    }
    const open = ioState.perIp.get(ip) || 0;
    if (open >= config.maxConnPerIp) {
        log('web', `rejecting ${ip}: ${open} sockets already open`);
        return next(new Error('Too many webchat connections from your network. Close other chat tabs and try again.'));
    }
    ioState.perIp.set(ip, open + 1);
    next();
});

const releaseIp = (ip) => {
    const n = (ioState.perIp.get(ip) || 1) - 1;
    if (n <= 0) ioState.perIp.delete(ip); else ioState.perIp.set(ip, n);
};

io.on('connection', (socket) => {
    const ip = socket.data.ip;
    log('web', `socket connected ${socket.id} from ${ip} (${ioState.activeConnections} active on IRC)`);

    let conn = null;
    let released = false;

    socket.on('join', safe(socket, 'join', (payload) => {
        const { nick, channel, channels, server, sessionToken } = payload || {};

        // 1. Resume existing session if token matches
        if (sessionToken && typeof sessionToken === 'string' && ioState.sessions.has(sessionToken)) {
            const existingConn = ioState.sessions.get(sessionToken);
            if (existingConn && !existingConn.destroyed) {
                log('web', `${socket.id} resuming session ${sessionToken.slice(0, 8)}... for nick ${existingConn.payload.nick}`);
                conn = existingConn;
                conn.attach(socket);
                ioState.sockets.set(socket.id, conn);
                return;
            }
        }

        log('web', `${socket.id} join request nick=${nick} channel=${channel} server=${server || 'default'} conn=${!!conn}`);
        if (conn && !conn.destroyed) { log('web', `${socket.id} join ignored, conn already active`); return; }
        if (conn) {
            // The previous bridge is dead (killed/retry-stopped) but the web
            // socket is still open. Drop the shell and let a fresh join take
            // over so the user can hit "Retry" without reloading the page.
            log('web', `${socket.id} join replacing dead connection`);
            ioState.sockets.delete(socket.id);
            conn = null;
        }

        if (!joinLimiter(socket.id) || !ipJoinLimiter(ip)) {
            socket.emit('status', { connected: false, message: 'Too many connect attempts. Please wait a minute and try again.' });
            return;
        }
        if (!validateNick(nick)) {
            // 'status' as well as 'error': the web UI leaves its connecting
            // state on status, so the user sees the reason instead of a spinner.
            socket.emit('status', { connected: false, invalidNick: true, message: 'Invalid nickname. Use 1-30 characters: letters, digits and [ ] \\ ` _ ^ { | } -, not starting with a digit or dash.' });
            socket.emit('error', { message: 'Invalid nickname.' });
            return;
        }

        // Resolve target server with whitelist enforcement
        let targetServer = config.defaultIrcServer;
        if (server) {
            if (config.allowedServers.includes(server)) {
                targetServer = server;
            } else {
                log('security', `blocked unauthorized server "${stripIrcControl(server)}" from ${ip}`);
                socket.emit('status_update', { text: `Invalid server. Using ${config.defaultIrcServer}...` });
            }
        }

        // Channels to restore after a gateway reconnect.
        const restore = Array.isArray(channels)
            ? [...new Set(channels.filter(c => typeof c === 'string' && c.trim()).map(normalizeChannel))].slice(0, config.maxChannelsPerUser)
            : [];

        const token = (sessionToken && typeof sessionToken === 'string' && /^[a-zA-Z0-9_-]{16,64}$/.test(sessionToken))
            ? sessionToken
            : crypto.randomBytes(16).toString('hex');

        conn = new IRCConnection({ nick, channel: normalizeChannel(channel), channels: restore, server: targetServer, ip, sessionToken: token }, socket, ioState);
        ioState.sessions.set(token, conn);
        ioState.sockets.set(socket.id, conn);
        conn.connect();
    }));

    // Explicit user logout (e.g. clicked Disconnect)
    socket.on('logout', safe(socket, 'logout', () => {
        log('web', `${socket.id} explicit logout requested`);
        if (conn) {
            conn.isExplicitLogout = true;
            conn.destroy();
            if (conn.sessionToken) ioState.sessions.delete(conn.sessionToken);
            conn = null;
        }
    }));

    // --- Web -> IRC ---
    socket.on('sendMessage', safe(socket, 'sendMessage', (payload) => {
        const { target, message } = payload || {};
        if (!conn) return;
        if (!conn.isRegistered) {
            socket.emit('status_update', { text: 'Not connected to IRC yet. Message not sent.' });
            return;
        }
        if (typeof message !== 'string' || typeof target !== 'string' || !message.trim() || !target.trim()) return;
        if (message.length > 512) return;                 // IRC line limit
        if (!msgLimiter(socket.id)) {
            socket.emit('status_update', { text: 'Slow down! You are sending messages too fast.' });
            return;
        }
        // Message content is deliberately NOT logged: it includes private
        // messages, and the log file is not a place for users' conversations.
        // Newlines are flattened so one event can never become several lines.
        conn.say(stripIrcControl(target), stripIrcControl(message));
    }));

    socket.on('join_channel', safe(socket, 'join_channel', (channel) => {
        if (!conn || typeof channel !== 'string') return;
        if (!cmdLimiter(socket.id)) {
            socket.emit('status_update', { text: 'Too many commands too quickly.' });
            return;
        }
        log('web', `${socket.id} join_channel ${normalizeChannel(channel)}`);
        conn.join(channel);
    }));

    socket.on('part_channel', safe(socket, 'part_channel', (channel) => {
        if (!conn || typeof channel !== 'string') return;
        if (!cmdLimiter(socket.id)) return;
        log('web', `${socket.id} part_channel ${stripIrcControl(channel)}`);
        conn.part(stripIrcControl(channel));
    }));

    socket.on('change_nick', safe(socket, 'change_nick', (newNick) => {
        if (!conn) return;
        if (!validateNick(newNick)) {
            socket.emit('status_update', { text: 'Invalid nickname. Use 1-30 characters, no spaces, not starting with a digit or dash.' });
            return;
        }
        if (!cmdLimiter(socket.id)) {
            socket.emit('status_update', { text: 'Too many commands too quickly.' });
            return;
        }
        log('web', `${socket.id} change_nick -> ${newNick}`);
        conn.changeNick(newNick);
    }));

    socket.on('run_command', safe(socket, 'run_command', (payload) => {
        const { command, args, channel } = payload || {};
        if (!conn || typeof command !== 'string') return;
        if (!cmdLimiter(socket.id)) {
            socket.emit('status_update', { text: 'Too many commands too quickly.' });
            return;
        }
        const cleanArgs = sanitizeArgs(args);
        if (channel && typeof channel === 'string') conn.activeChannelValue = normalizeChannel(channel);
        // Only the command name is logged; arguments can carry notices,
        // away messages or raw lines that are as private as chat text.
        log('web', `${socket.id} run_command /${stripIrcControl(command).slice(0, 20)} chan=${channel || '-'}`);
        conn.runCommand(command, cleanArgs);
    }));

    socket.on('list_channels', safe(socket, 'list_channels', () => {
        if (!conn || !conn.client) return;
        if (!cmdLimiter(socket.id)) {
            socket.emit('status_update', { text: 'Too many commands too quickly.' });
            return;
        }
        log('web', `${socket.id} list_channels requested`);
        // Some networks take a while on LIST. Give it 15s before declaring
        // the network unsupported, and reset the accumulation buffer.
        const c = conn;
        if (c.pendingListTimeout) clearTimeout(c.pendingListTimeout);
        c.listBuffer = [];
        c.pendingListTimeout = setTimeout(() => {
            c.pendingListTimeout = null;
            socket.emit('channellist', { channels: [], unsupported: true });
        }, 15000);
        c.client.list();
    }));

    socket.on('disconnect', safe(socket, 'disconnect', (reason) => {
        log('web', `socket disconnected ${socket.id} (${reason})`);
        if (!released) { released = true; releaseIp(ip); }
        if (conn) {
            if (conn.isExplicitLogout || !conn.isRegistered) {
                log('irc', `destroying connection immediately (explicit=${conn.isExplicitLogout}, registered=${conn.isRegistered})`);
                conn.destroy();
                if (conn.sessionToken) ioState.sessions.delete(conn.sessionToken);
                conn = null;
            } else {
                // Backgrounded on mobile, network drop, or tab asleep: keep IRC connection alive!
                conn.detach();
            }
        }
        ioState.sockets.delete(socket.id);
    }));
});

// ---------------------------------------------------------------------------
// Health endpoint (for LB probes / uptime checks)
// ---------------------------------------------------------------------------

app.get('/health', (_req, res) => {
    res.json({
        ok: true,
        uptime: process.uptime(),
        activeIrcConnections: ioState.activeConnections,
        activeSessions: ioState.sessions.size,
        registeredTotal: ioState.registered,
        memory: Math.round(process.memoryUsage().rss / 1024 / 1024),
    });
});

// ---------------------------------------------------------------------------
// Automation & Provisioning (X Account & BNC)
// ---------------------------------------------------------------------------

let pgPool = null;
function getPgPool() {
    if (!pgPool) {
        pgPool = new Pool({
            host: config.pg.host,
            port: config.pg.port,
            user: config.pg.user,
            password: config.pg.password,
            database: config.pg.database,
            max: 5,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 5000,
        });
        pgPool.on('error', (err) => {
            log('warn', 'PostgreSQL pool error:', err.message);
        });
    }
    return pgPool;
}

function makeGnuworldPassword(password) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let salt = '';
    const bytes = crypto.randomBytes(8);
    for (let i = 0; i < 8; i++) {
        salt += chars[bytes[i] % chars.length];
    }
    const hash = crypto.createHash('md5').update(salt + password).digest('hex');
    return salt + hash;
}

function generateRandomPassword(length = 16) {
    const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!#%*';
    let res = '';
    const bytes = crypto.randomBytes(length);
    for (let i = 0; i < length; i++) {
        res += chars[bytes[i] % chars.length];
    }
    return res;
}

function checkAutomationAuth(req, res, next) {
    const secret = req.headers['x-automation-secret'] || (req.headers['authorization'] || '').replace(/^Bearer\s+/i, '');
    // Fail closed: without a configured secret the automation API stays off.
    if (!config.automationSecret) {
        return res.status(503).json({ success: false, message: 'Automation is not configured.' });
    }
    if (secret !== config.automationSecret) {
        return res.status(401).json({ success: false, message: 'Unauthorized automation access.' });
    }
    next();
}

function zncConnect() {
    return new Promise((resolve, reject) => {
        const sock = net.connect(config.znc.port, config.znc.host);
        const timer = setTimeout(() => { sock.destroy(); reject(new Error('ZNC connection timeout')); }, 6000);
        let authed = false;
        sock.on('connect', () => {
            sock.write(`PASS ${config.znc.password}\r\nNICK ${config.znc.user}\r\nUSER ${config.znc.user} 0 * :${config.znc.user}\r\n`);
        });
        sock.on('data', (d) => {
            const str = d.toString();
            if (!authed && (str.includes('001') || str.includes('Welcome') || str.includes('376') || str.includes('422'))) {
                authed = true;
                clearTimeout(timer);
                resolve(sock);
            }
        });
        sock.on('error', (e) => { clearTimeout(timer); reject(e); });
    });
}

async function zncListUsers() {
    const sock = await zncConnect();
    return new Promise((resolve) => {
        const users = new Set();
        sock.write('PRIVMSG *controlpanel :ListUsers\r\n');
        setTimeout(() => {
            try { sock.write('QUIT\r\n'); sock.destroy(); } catch (_) {}
            resolve(users);
        }, 1200);

        sock.on('data', (d) => {
            const lines = d.toString().split('\r\n');
            for (const line of lines) {
                const match = line.match(/PRIVMSG [^:]+:\s*\|\s*([a-zA-Z0-9_-]+)\s*\|/);
                if (match && match[1] && match[1] !== 'Username') {
                    users.add(match[1].toLowerCase());
                }
            }
        });
    });
}

async function allocateVanityHost(username) {
    const spoolDir = config.znc.spoolDir;
    const provDir = path.join(spoolDir, 'znc-provision');
    const doneDir = path.join(spoolDir, 'znc-done');

    try { fs.mkdirSync(provDir, { recursive: true }); } catch (_) {}
    try { fs.mkdirSync(doneDir, { recursive: true }); } catch (_) {}

    const reqFile = path.join(provDir, username);
    const doneFile = path.join(doneDir, username);

    if (fs.existsSync(doneFile)) {
        try { fs.unlinkSync(doneFile); } catch (_) {}
    }

    // 1. Write request to spool
    fs.writeFileSync(reqFile, `add ${username}\n`, 'utf-8');

    // 2. Poll doneFile (up to 8 seconds, checking every 300ms)
    const startTime = Date.now();
    while (Date.now() - startTime < 8000) {
        await new Promise(r => setTimeout(r, 300));
        if (fs.existsSync(doneFile)) {
            try {
                const content = fs.readFileSync(doneFile, 'utf-8').trim();
                const parts = content.split(/\s+/);
                if (parts.length >= 2) {
                    try { fs.unlinkSync(doneFile); } catch (_) {}
                    return { vanityHost: parts[0], ula: parts[1] };
                }
            } catch (_) {}
        }
    }

    throw new Error('Vanity host allocation timed out');
}

async function zncProvisionUser({ username, password, nick, ula }) {
    const sock = await zncConnect();
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            try { sock.destroy(); } catch (_) {}
            reject(new Error('ZNC provisioning commands timed out'));
        }, 8000);

        const send = (cmd) => {
            const cleanCmd = String(cmd).replace(/[\r\n]+/g, ' ');
            sock.write(`PRIVMSG *controlpanel :${cleanCmd}\r\n`);
        };
        send(`AddUser ${username} ${password}`);
        send(`Set Nick ${username} ${nick || username}`);
        send(`Set AltNick ${username} ${(nick || username)}_`);
        send(`Set Ident ${username} ${username}`);
        send(`Set RealName ${username} ${nick || username}`);
        send(`AddNetwork ${username} NationCHAT`);
        send(`SetNetwork Ident ${username} NationCHAT ${username}`);
        send(`AddServer ${username} NationCHAT fd00:4e43:0:7::2 6667`);
        send(`AddChan ${username} NationCHAT #NationCHAT`);
        send(`SetChan InConfig ${username} NationCHAT #NationCHAT true`);
        send(`SetChan AutoClearChanBuffer ${username} NationCHAT #NationCHAT false`);
        send(`SetChan BufferSize ${username} NationCHAT #NationCHAT 100`);
        send(`AddChan ${username} NationCHAT #NationBNC`);
        send(`SetChan InConfig ${username} NationCHAT #NationBNC true`);
        send(`SetChan AutoClearChanBuffer ${username} NationCHAT #NationBNC false`);
        send(`SetChan BufferSize ${username} NationCHAT #NationBNC 50`);
        if (ula) {
            send(`SetNetwork BindHost ${username} NationCHAT ${ula}`);
            send(`Set BindHost ${username} ${ula}`);
        }
        send(`Set DenySetBindHost ${username} true`);
        send(`Set MaxNetworks ${username} 1`);
        send(`Set QuitMsg ${username} NationCHAT BNC - irc.nationchat.org`);
        send(`LoadModule ${username} chansaver`);
        send(`LoadModule ${username} perform`);
        send(`Reconnect ${username} NationCHAT`);
        sock.write(`PRIVMSG *status :saveconfig\r\n`);
        setTimeout(() => {
            clearTimeout(timer);
            try {
                sock.write(`QUIT\r\n`);
                sock.destroy();
            } catch (_) {}
            resolve();
        }, 1500);
    });
}

// Check automation health
app.get('/api/automation/health', checkAutomationAuth, async (_req, res) => {
    let pgOk = false;
    let zncOk = false;
    try {
        const pool = getPgPool();
        const r = await pool.query('SELECT 1;');
        pgOk = r.rows.length > 0;
    } catch (_) {}

    try {
        const users = await zncListUsers();
        zncOk = users.size > 0;
    } catch (_) {}

    res.json({ ok: true, pg: pgOk, znc: zncOk });
});

// X Account registration on CService (GNUWorld)
app.post('/api/automation/account/register', checkAutomationAuth, async (req, res) => {
    const { username, email, password: userPass } = req.body || {};
    const cleanNick = (username || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();

    // 1. Nick validation
    if (!cleanNick || cleanNick.length > 15 || !/^[a-zA-Z0-9_\[\]\\`^{}|-]+$/.test(cleanNick)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid nickname. Must be 1-15 characters and contain only letters, numbers, or valid IRC characters.'
        });
    }

    // 2. Email validation
    if (!cleanEmail || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
        return res.status(400).json({
            success: false,
            message: 'Please provide a valid email address.'
        });
    }

    const password = (userPass || '').trim() || generateRandomPassword(12);

    try {
        const pool = getPgPool();

        // 3. Check noreg table for reserved / forbidden / blocked nicknames
        const noregCheck = await pool.query(
            'SELECT id, reason FROM noreg WHERE LOWER(user_name) = LOWER($1) AND type IN (1, 2, 4, 5, 6);',
            [cleanNick]
        );
        if (noregCheck.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: `The nickname '${cleanNick}' is reserved or restricted on NationCHAT.`
            });
        }

        // 4. Duplicate username check
        const dupCheck = await pool.query('SELECT id FROM users WHERE LOWER(user_name) = LOWER($1);', [cleanNick]);
        if (dupCheck.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: `Nickname '${cleanNick}' is already registered on X Services. Please choose another nickname.`
            });
        }

        // 5. Check maximum accounts per email address (capped at 3)
        const emailCountCheck = await pool.query(
            'SELECT COUNT(*) AS total FROM users WHERE LOWER(email) = LOWER($1);',
            [cleanEmail]
        );
        const accountCount = parseInt(emailCountCheck.rows[0]?.total || 0, 10);
        if (accountCount >= 3) {
            return res.status(400).json({
                success: false,
                message: 'The maximum limit of 3 accounts has already been registered with this email address.'
            });
        }

        // 6. GNUWorld Password Hashing: salt (8 chars) + MD5(salt + password)
        const storedPassword = makeGnuworldPassword(password);
        const nowTs = Math.floor(Date.now() / 1000);

        // 7. Insertion into cservice.users (fires trigger new_user)
        const result = await pool.query(
            `INSERT INTO users (user_name, password, email, question_id, verificationdata, language_id, maxlogins, last_updated, flags)
             VALUES ($1, $2, $3, 1, 'web_registration', 1, 3, $4, 0) RETURNING id;`,
            [cleanNick, storedPassword, cleanEmail, nowTs]
        );

        const userId = result.rows[0].id;
        log('auth', `New X Account registered: ${cleanNick} (id=${userId}, email=${cleanEmail})`);

        return res.json({
            success: true,
            user_id: userId,
            username: cleanNick,
            password: password,
            email: cleanEmail,
            message: `X Account '${cleanNick}' successfully registered on CService.`
        });
    } catch (err) {
        log('fatal', 'X Account registration DB error:', err.message);
        return res.status(500).json({
            success: false,
            message: 'Database error during account registration. Please try again later.'
        });
    }
});

// Per-account failed login tracker for verify-login (5 failed attempts locks for 15 minutes)
const accountLockoutMap = new Map();

// Clean up stale lockout records every 10 minutes
setInterval(() => {
    const now = Date.now();
    for (const [k, v] of accountLockoutMap.entries()) {
        if (v.lockedUntil && now > v.lockedUntil) {
            accountLockoutMap.delete(k);
        } else if (!v.lockedUntil && now - v.lastAttempt > 15 * 60 * 1000) {
            accountLockoutMap.delete(k);
        }
    }
}, 10 * 60 * 1000);

// Verify X Account Login Credentials
app.post('/api/automation/account/verify-login', checkAutomationAuth, async (req, res) => {
    const { username, password } = req.body || {};
    const cleanNick = (username || '').trim();
    const cleanPass = (password || '').trim();

    if (!cleanNick || !cleanPass) {
        return res.status(400).json({ success: false, message: 'Please provide both nickname and password.' });
    }

    const lockKey = cleanNick.toLowerCase();
    const lockRecord = accountLockoutMap.get(lockKey);
    const now = Date.now();

    if (lockRecord && lockRecord.lockedUntil && now < lockRecord.lockedUntil) {
        const remainingMinutes = Math.ceil((lockRecord.lockedUntil - now) / 60000);
        return res.status(429).json({
            success: false,
            message: `Too many failed login attempts for this account. Please wait ${remainingMinutes} minute(s) before trying again.`
        });
    }

    try {
        const pool = getPgPool();
        const r = await pool.query('SELECT id, user_name, password, email FROM users WHERE LOWER(user_name) = LOWER($1);', [cleanNick]);
        if (r.rows.length === 0) {
            const currentAttempts = (lockRecord ? lockRecord.count : 0) + 1;
            if (currentAttempts >= 5) {
                accountLockoutMap.set(lockKey, { count: currentAttempts, lockedUntil: now + 15 * 60 * 1000, lastAttempt: now });
            } else {
                accountLockoutMap.set(lockKey, { count: currentAttempts, lockedUntil: 0, lastAttempt: now });
            }
            return res.status(401).json({ success: false, message: 'Invalid nickname or password. Please verify your credentials.' });
        }

        const user = r.rows[0];
        const stored = user.password;
        if (!stored || stored.length < 8) {
            return res.status(500).json({ success: false, message: 'Invalid password structure in database.' });
        }

        const salt = stored.slice(0, 8);
        const expected = salt + crypto.createHash('md5').update(salt + cleanPass).digest('hex');
        if (expected !== stored) {
            const currentAttempts = (lockRecord ? lockRecord.count : 0) + 1;
            if (currentAttempts >= 5) {
                accountLockoutMap.set(lockKey, { count: currentAttempts, lockedUntil: now + 15 * 60 * 1000, lastAttempt: now });
            } else {
                accountLockoutMap.set(lockKey, { count: currentAttempts, lockedUntil: 0, lastAttempt: now });
            }
            return res.status(401).json({ success: false, message: 'Invalid nickname or password. Please verify your credentials.' });
        }

        accountLockoutMap.delete(lockKey);
        log('auth', `X Account login verified: ${user.user_name} (id=${user.id})`);
        return res.json({
            success: true,
            user_id: user.id,
            username: user.user_name,
            email: user.email,
            message: `Authentication successful as '${user.user_name}'.`
        });
    } catch (err) {
        log('fatal', 'Login verification DB error:', err.message);
        return res.status(500).json({ success: false, message: 'Database error during login verification.' });
    }
});

// Automated Password Reset on CService
app.post('/api/automation/account/reset-password', checkAutomationAuth, async (req, res) => {
    const { username, email } = req.body || {};
    const cleanNick = (username || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();

    // Both nickname and email are strictly mandatory
    if (!cleanNick || !cleanEmail) {
        return res.status(400).json({
            success: false,
            message: 'Please provide both your registered nickname and registered email address.'
        });
    }

    try {
        const pool = getPgPool();
        const r = await pool.query('SELECT id, user_name, email FROM users WHERE LOWER(user_name) = LOWER($1);', [cleanNick]);

        // Generic response on mismatch to prevent user and email enumeration
        if (r.rows.length === 0) {
            return res.json({
                success: true,
                username: cleanNick,
                email: cleanEmail,
                message: 'If the provided nickname and email match an active account, reset instructions have been dispatched.'
            });
        }

        const user = r.rows[0];
        const regEmail = (user.email || '').trim().toLowerCase();
        if (cleanEmail !== regEmail) {
            return res.json({
                success: true,
                username: cleanNick,
                email: cleanEmail,
                message: 'If the provided nickname and email match an active account, reset instructions have been dispatched.'
            });
        }

        const newPass = generateRandomPassword(14);
        const newHash = makeGnuworldPassword(newPass);
        const nowTs = Math.floor(Date.now() / 1000);

        await pool.query('UPDATE users SET password = $1, last_updated = $2 WHERE id = $3;', [newHash, nowTs, user.id]);
        log('auth', `Password reset for X account: ${user.user_name} (id=${user.id})`);

        return res.json({
            success: true,
            user_id: user.id,
            username: user.user_name,
            password: newPass,
            email: user.email,
            message: `Password reset successfully for '${user.user_name}'.`
        });
    } catch (err) {
        log('fatal', 'Password reset DB error:', err.message);
        return res.status(500).json({ success: false, message: 'Database error during password reset.' });
    }
});

// ---------------------------------------------------------------------------
// BNC request abuse protection
//
// The public form asks only for an X account (no password). To stop people
// claiming someone else's account, credentials always go to the email that is
// registered on the X account in cservice, never to an address typed in the
// form. On top of that: the X account must exist, not be suspended or marked
// as fraud, be old enough, have a permanent email, and stay within the limits
// below. A small JSON ledger in the spool folder keeps the counts across
// restarts.
// ---------------------------------------------------------------------------

const DAY_MS = 24 * 60 * 60 * 1000;
const X_FLAG_SUSPENDED = 0x01;
const X_FLAG_FRAUD = 0x08;
const bncLedgerFile = () => path.join(config.znc.spoolDir, 'bnc-ledger', 'ledger.json');
const bncInflight = new Set();
let disposableDomains = null;

function isDisposableEmail(email) {
    if (!disposableDomains) {
        disposableDomains = new Set();
        try {
            for (const line of fs.readFileSync(config.bnc.disposableDomainsFile, 'utf-8').split('\n')) {
                const d = line.trim().toLowerCase();
                if (d && !d.startsWith('#')) disposableDomains.add(d);
            }
            log('info', `Loaded ${disposableDomains.size} disposable email domains.`);
        } catch (err) {
            log('warn', `Disposable email list not loaded: ${err.message}`);
        }
    }
    // Match the domain and every parent domain (a.b.mailinator.com).
    const parts = String(email).split('@').pop().toLowerCase().split('.');
    for (let i = 0; i < parts.length - 1; i++) {
        if (disposableDomains.has(parts.slice(i).join('.'))) return true;
    }
    return false;
}

// A missing ledger is normal (first run). Any other read error is thrown, so a
// damaged file stops provisioning instead of being silently overwritten.
function readBncLedger() {
    let raw;
    try {
        raw = fs.readFileSync(bncLedgerFile(), 'utf-8');
    } catch (err) {
        if (err.code === 'ENOENT') return { accounts: [], requests: [] };
        throw err;
    }
    const data = JSON.parse(raw);
    return {
        accounts: Array.isArray(data.accounts) ? data.accounts : [],
        requests: Array.isArray(data.requests) ? data.requests : [],
    };
}

function writeBncLedger(ledger) {
    const file = bncLedgerFile();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const cutoff = Date.now() - DAY_MS;
    ledger.requests = ledger.requests.filter((r) => r.ts > cutoff);
    const tmp = `${file}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(ledger), 'utf-8');
    fs.renameSync(tmp, file);
}

// IPv6 users usually hold a whole /64, so count them per /64, not per address.
function ipLimitKey(ip) {
    if (!ip.includes(':')) return ip;
    const groups = ip.split('::');
    const head = groups[0] ? groups[0].split(':') : [];
    const tail = groups.length > 1 && groups[1] ? groups[1].split(':') : [];
    const full = groups.length > 1
        ? [...head, ...Array(Math.max(0, 8 - head.length - tail.length)).fill('0'), ...tail]
        : head;
    return `${full.slice(0, 4).map((g) => (g || '0').toLowerCase().replace(/^0+(?=.)/, '')).join(':')}::/64`;
}

function maskEmail(email) {
    const [user, domain] = String(email).split('@');
    return `${(user || '').slice(0, 1)}***@${domain || ''}`;
}

// signup_ts is empty for accounts made by the web automation, so fall back to
// last_updated (set at creation). Older cservice schemas lack signup_ts.
async function lookupXAccount(name) {
    const pool = getPgPool();
    const sql = (created) =>
        `SELECT id, user_name, email, flags, ${created} AS created FROM users WHERE LOWER(user_name) = LOWER($1);`;
    let r;
    try {
        r = await pool.query(sql('COALESCE(signup_ts, last_updated)'), [name]);
    } catch (err) {
        if (err.code !== '42703') throw err; // undefined_column
        r = await pool.query(sql('last_updated'), [name]);
    }
    return r.rows[0] || null;
}

// BNC Provisioning on ZNC
app.post('/api/automation/bnc/provision', checkAutomationAuth, async (req, res) => {
    const { nickname, xAccount, clientIp } = req.body || {};
    const xName = String(xAccount || '').trim();
    const ip = ipLimitKey(normalizeIp(clientIp));

    if (!xName || xName.length > 32) {
        return res.status(400).json({ success: false, message: 'Please enter your X account username.' });
    }

    const rawUser = String(nickname || xName).trim();
    // Sanitize to clean alphanumeric username for ZNC
    const username = rawUser.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 15);
    const cleanNick = String(nickname || username).replace(/[^a-zA-Z0-9_\[\]\\`^{}|-]/g, '').slice(0, 15);

    if (!username || username.length < 2) {
        return res.status(400).json({
            success: false,
            message: 'Invalid username for BNC account (must be 2-15 alphanumeric characters).'
        });
    }

    // 1. Per-IP daily request limit (every attempt counts, successful or not).
    let ledger;
    try {
        ledger = readBncLedger();
        if (ip !== 'unknown') {
            const since = Date.now() - DAY_MS;
            const recent = ledger.requests.filter((r) => r.ip === ip && r.ts > since).length;
            if (recent >= config.bnc.maxRequestsPerIpPerDay) {
                return res.status(429).json({
                    success: false,
                    message: 'Too many BNC requests from your connection today. Please try again tomorrow, or ask in #NationBNC.'
                });
            }
            ledger.requests.push({ ip, ts: Date.now() });
            writeBncLedger(ledger);
        }
    } catch (err) {
        log('fatal', 'BNC ledger error:', err.message);
        return res.status(500).json({ success: false, message: 'BNC requests are unavailable right now. Please try again later.' });
    }

    // 2. The X account must exist, be in good standing and be old enough.
    let xUser;
    try {
        xUser = await lookupXAccount(xName);
    } catch (err) {
        log('fatal', 'BNC X account lookup error:', err.message);
        return res.status(500).json({ success: false, message: 'Could not check your X account right now. Please try again later.' });
    }
    if (!xUser) {
        return res.status(404).json({
            success: false,
            message: `X account '${xName}' was not found. Register one at nationchat.org/account/register first.`
        });
    }
    if ((Number(xUser.flags) || 0) & (X_FLAG_SUSPENDED | X_FLAG_FRAUD)) {
        return res.status(403).json({ success: false, message: 'This X account cannot request a BNC. Please contact #NationBNC.' });
    }
    const minDays = config.bnc.minXAccountAgeDays;
    const ageDays = (Date.now() / 1000 - (Number(xUser.created) || 0)) / 86400;
    if (minDays > 0 && ageDays < minDays) {
        const wait = Math.max(1, Math.ceil(minDays - ageDays));
        return res.status(403).json({
            success: false,
            message: `Your X account must be at least ${minDays} days old to request a BNC. Please try again in ${wait} day(s).`
        });
    }

    // 3. Credentials go only to the email registered on the X account.
    const email = String(xUser.email || '').trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Your X account has no valid email address on file. Please contact #NationBNC.'
        });
    }
    if (isDisposableEmail(email)) {
        return res.status(400).json({
            success: false,
            message: 'The email on your X account is a temporary address. Please change it to a permanent one, or contact #NationBNC.'
        });
    }

    // 4. One BNC per X account and per email.
    const xKey = String(xUser.user_name).toLowerCase();
    const xCount = ledger.accounts.filter((a) => a.xAccount === xKey).length;
    const emailCount = ledger.accounts.filter((a) => a.email === email).length;
    if (xCount >= config.bnc.maxPerXAccount || emailCount >= config.bnc.maxPerEmail) {
        return res.status(409).json({
            success: false,
            message: 'This X account already has a NationCHAT BNC. Please contact #NationBNC if you lost your details.'
        });
    }
    const lockKeys = [`x:${xKey}`, `e:${email}`];
    if (lockKeys.some((k) => bncInflight.has(k))) {
        return res.status(409).json({ success: false, message: 'A BNC request for this X account is already in progress.' });
    }
    lockKeys.forEach((k) => bncInflight.add(k));

    const password = generateRandomPassword(16);

    try {
        // 5. Check if user already exists on ZNC
        const existingUsers = await zncListUsers();
        if (existingUsers.has(username.toLowerCase())) {
            return res.status(409).json({
                success: false,
                message: `A BNC account with username '${username}' already exists. Please contact #NationBNC if you lost your password.`
            });
        }

        // 6. Queue vanity host allocation via nc-znc-provision
        const { vanityHost, ula } = await allocateVanityHost(username);

        // 7. Provision user in ZNC controlpanel
        await zncProvisionUser({
            username,
            password,
            nick: cleanNick || username,
            ula,
        });

        log('irc', `BNC provisioned: ${username} -> ${vanityHost} (${ula}) for X account ${xUser.user_name}`);

        try {
            const fresh = readBncLedger();
            fresh.accounts.push({ xAccount: xKey, email, username, ts: Date.now() });
            writeBncLedger(fresh);
        } catch (err) {
            log('warn', `BNC ledger not updated for ${username}: ${err.message}`);
        }

        return res.json({
            success: true,
            username,
            password,
            vanity_host: vanityHost,
            ula,
            server: 'bnc.nationchat.org',
            ssl_port: 1234,
            plain_port: 4321,
            x_account: xUser.user_name,
            email,
            email_masked: maskEmail(email),
            message: `BNC account '${username}' successfully created and connected.`
        });
    } catch (err) {
        log('fatal', `BNC provisioning error for ${username}:`, err.message);
        return res.status(500).json({
            success: false,
            message: `BNC provisioning failed: ${err.message}`
        });
    } finally {
        lockKeys.forEach((k) => bncInflight.delete(k));
    }
});

// Rate limit for outbound probes so one client can't turn the gateway into a
// port-scanner against the IRC servers.
const probeLimiter = makeLimiter(60, 60000);

// TCP latency probe for a whitelisted server (used by the Servers page).
app.get('/probe', (req, res) => {
    const host = stripIrcControl(req.query.host || '');
    const port = parseInt(req.query.port || config.ircPort, 10);
    if (!host || !config.allowedServers.includes(host)) {
        return res.status(400).json({ error: 'bad host' });
    }
    if (Number.isNaN(port) || (port !== config.ircPort && port !== config.ircPortSsl && !(port >= 6667 && port <= 7000))) {
        return res.status(400).json({ error: 'bad port' });
    }
    const probeKey = normalizeIp(req.ip || req.socket.remoteAddress);
    if (!probeLimiter(probeKey)) {
        return res.status(429).json({ error: 'too many probes' });
    }

    const ssl = String(req.query.ssl) === 'true';
    const startedAt = Date.now();
    const socket = ssl ? tls.connect({ host, port, servername: host, rejectUnauthorized: false }) : net.connect({ host, port });

    // A timeout and an error can both fire for the same connection; answering
    // twice would throw ERR_HTTP_HEADERS_SENT inside a socket handler and
    // crash the process. Guard so only the first event responds.
    let responded = false;
    const respond = (payload) => {
        if (responded) return;
        responded = true;
        try { res.json(payload); } catch (_) { /* headers already gone */ }
        cleanup();
    };
    const cleanup = () => { try { socket.destroy(); } catch (_) { /* noop */ } };

    socket.setTimeout(5000);
    socket.once('connect', () => respond({ host, port, online: true, latencyMs: Date.now() - startedAt }));
    socket.once('timeout', () => respond({ host, port, online: false, latencyMs: null, error: 'timeout' }));
    socket.once('error', (err) => respond({ host, port, online: false, latencyMs: null, error: err.code || 'error' }));
});

// ---------------------------------------------------------------------------
// Graceful shutdown
// ---------------------------------------------------------------------------

async function shutdown(signal, exitCode = 0) {
    log('gw', `${signal} received. Closing ${ioState.sessions.size} sessions (${ioState.sockets.size} sockets)...`);
    for (const conn of ioState.sessions.values()) conn.destroy();
    ioState.sessions.clear();
    ioState.sockets.clear();
    server.close(() => process.exit(exitCode));
    setTimeout(() => process.exit(exitCode), 5000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// ---------------------------------------------------------------------------
// Crash-proofing: the gateway must never die silently. If anything throws at
// process level we record the full stack to the log file, destroy bridges,
// and exit non-zero so the process manager (PM2/systemd) restarts us cleanly
// instead of leaving users hanging on a dead gateway.
// loaded the log file
process.on('uncaughtException', (err) => {
    try { log('fatal', 'uncaughtException — restarting:', err.stack || err); } catch (_) { /* noop */ }
    try { fs.appendFileSync(LOG_FILE, `${nowStamp()} [fatal] uncaughtException: ${err.stack || err}\n`); } catch (_) { /* noop */ }
    shutdown('uncaughtException', 1);
});
process.on('unhandledRejection', (reason) => {
    const detail = reason && reason.stack ? reason.stack : String(reason);
    log('fatal', 'unhandledRejection:', detail);
    try { fs.appendFileSync(LOG_FILE, `${nowStamp()} [fatal] unhandledRejection: ${detail}\n`); } catch (_) { /* noop */ }
});

// Emit an immediate health check failure if another instance is squatting on
// our port (double-start protection).
server.on('error', (err) => {
    log('fatal', `server error: ${err && err.code || err}. Exiting so PM2 can restart us.`);
    process.exit(1);
});

server.listen(config.port, () => {
    console.log(`>> NationCHAT Gateway running on port ${config.port}`);
    console.log(`>> Target IRC Proxy: ${config.defaultIrcServer}:${config.useSsl ? config.ircPortSsl : config.ircPort}${config.useSsl ? ' (TLS)' : ''}`);
    console.log(`>> Allowed servers: ${config.allowedServers.join(', ')}`);
    console.log(`>> Limits: ${config.maxConnPerIp} sockets per IP, ${config.maxTotalConn} total, trust proxy=${config.trustProxy}, WEBIRC=${config.webircPassword ? 'on' : 'off'}`);
    console.log(`>> Log file: ${LOG_FILE}`);
    if (process.env.NODE_ENV === 'production') {
        if (config.corsOrigin.includes('*')) log('warn', 'CORS_ORIGIN is "*": any website can open webchat sessions through this gateway. Set it to the site origin(s).');
        if (!config.trustProxy) log('warn', 'TRUST_PROXY is off. Behind nginx every user shares the proxy IP and the per-IP cap will block them. Set TRUST_PROXY=true.');
        if (!config.webircPassword) log('warn', 'WEBIRC is off: the IRC server sees every web user as the gateway IP.');
    }
});