/**
 * NationCHAT server status prober.
 *
 * Runs next to the gateway with the HOST network (so it has IPv4 and IPv6),
 * opens a plain TCP connection to each public IRC address every PROBE_INTERVAL
 * seconds, and writes the results to PROBE_STATUS_FILE. The gateway's /probe
 * endpoint serves that file, so visitors never trigger probes themselves.
 *
 * It only connects out and closes immediately (no IRC registration); it
 * listens on nothing.
 *
 * Env: PROBE_HOSTS=a,b,c  PROBE_PORT=6667  PROBE_INTERVAL=60
 *      PROBE_STATUS_FILE=/status/probe.json
 *      Hosts ending in "6" before the domain (irc6., newyork6., ...) are
 *      probed over IPv6, the others over IPv4.
 */

const net = require('node:net');
const dns = require('node:dns').promises;
const fs = require('node:fs');
const path = require('node:path');

const HOSTS = (process.env.PROBE_HOSTS || '').split(',').map(s => s.trim()).filter(Boolean);
const PORT = parseInt(process.env.PROBE_PORT || '6667', 10);
const INTERVAL = Math.max(30, parseInt(process.env.PROBE_INTERVAL || '60', 10)) * 1000;
const OUT = process.env.PROBE_STATUS_FILE || '/status/probe.json';
const TIMEOUT = 5000;

const isV6Name = (host) => /^[a-z]+6\./i.test(host);

async function probe(host) {
    const family = isV6Name(host) ? 6 : 4;
    let address;
    try {
        ({ address } = await dns.lookup(host, { family }));
    } catch (e) {
        return { online: false, latencyMs: null, family, error: 'dns' };
    }
    return new Promise((resolve) => {
        const started = Date.now();
        const sock = net.connect({ host: address, port: PORT, family });
        let done = false;
        const finish = (r) => {
            if (done) return;
            done = true;
            sock.destroy();
            resolve({ family, ...r });
        };
        sock.setTimeout(TIMEOUT);
        sock.once('connect', () => finish({ online: true, latencyMs: Date.now() - started }));
        sock.once('timeout', () => finish({ online: false, latencyMs: null, error: 'timeout' }));
        sock.once('error', (e) => finish({ online: false, latencyMs: null, error: e.code || 'error' }));
    });
}

async function round() {
    const results = {};
    for (const host of HOSTS) {
        // Sequential on purpose: gentle on the IRC servers' connection throttles.
        results[host] = await probe(host);
    }
    const data = JSON.stringify({ ts: Date.now(), port: PORT, results });
    const tmp = path.join(path.dirname(OUT), `.probe-${process.pid}.tmp`);
    fs.writeFileSync(tmp, data);
    fs.renameSync(tmp, OUT); // atomic: the gateway never reads a half-written file
    const up = Object.values(results).filter(r => r.online).length;
    console.log(`${new Date().toISOString()} probed ${HOSTS.length} hosts, ${up} up`);
}

if (!HOSTS.length) {
    console.error('PROBE_HOSTS is empty');
    process.exit(1);
}
round().catch(e => console.error('probe round failed:', e.message));
setInterval(() => round().catch(e => console.error('probe round failed:', e.message)), INTERVAL);
