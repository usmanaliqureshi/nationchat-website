'use client';

import { useEffect, useState } from 'react';

import { GATEWAY_URL } from '../lib/gateway';

export interface ProbeResult {
    host: string;
    online: boolean;
    /** Measured from the visitor's browser (~2x RTT via TLS handshake timing). */
    browserMs: number | null;
    /** Measured by the gateway backend (plain TCP connect). */
    edgeMs: number | null;
    ts: number;
}

/* ------------------------------------------------------------------ */
/* Shared probe store - multiple components (status chip + latency     */
/* pills) reuse one result set instead of duplicating probes.          */
/* ------------------------------------------------------------------ */

const probeStore: Record<string, ProbeResult | undefined> = {};
const subscribers = new Set<() => void>();
const inflight: Record<string, Promise<void>> = {};
const FRESH_MS = 30_000;

function publish(result: ProbeResult) {
    probeStore[result.host] = result;
    subscribers.forEach((fn) => fn());
}

async function probeHost(host: string) {
    // Authoritative reachability and latency measured via the gateway TCP probe
    let edgeMs: number | null = null;
    let gatewayOnline = false;
    try {
        const res = await fetch(`${GATEWAY_URL}/probe?host=${encodeURIComponent(host)}&port=6667`, { cache: 'no-store' });
        if (res.ok) {
            const data = await res.json();
            gatewayOnline = Boolean(data.online);
            edgeMs = typeof data.latencyMs === 'number' ? data.latencyMs : null;
        }
    } catch {
        // gateway unavailable
    }

    publish({
        host,
        online: gatewayOnline,
        browserMs: null,
        edgeMs,
        ts: Date.now(),
    });
}

export function useProbes(hosts: string[]): (ProbeResult | undefined)[] {
    const [, bump] = useState(0);

    useEffect(() => {
        const notify = () => bump((n) => n + 1);
        subscribers.add(notify);
        notify();

        for (const host of Array.from(new Set(hosts))) {
            const cached = probeStore[host];
            if (cached && Date.now() - cached.ts < FRESH_MS) continue;
            if (!inflight[host]) {
                inflight[host] = probeHost(host).finally(() => { delete inflight[host]; });
            }
        }

        return () => { subscribers.delete(notify); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [hosts.join('|')]);

    return hosts.map((h) => probeStore[h]);
}

/* ------------------------------------------------------------------ */
/* Presentational bits                                                 */
/* ------------------------------------------------------------------ */

const pillBase =
    'inline-flex items-center gap-1 rounded-[4px] border px-2 py-[2px] font-mono text-[10px] font-semibold uppercase tracking-[0.08em]';
const chip = (border: string, text: string) => `${pillBase} ${border} ${text}`;

function Pill({ result }: { result?: ProbeResult }) {
    if (!result) {
        return (
            <span className={chip('border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/5', 'text-gray-500')} title="Measuring…">
                <i className="fa-solid fa-circle-notch fa-spin text-[8px]" /> …
            </span>
        );
    }
    if (!result.online) {
        return (
            <span className={chip('border-red-500/40 bg-red-500/10', 'text-red-600 dark:text-red-400')} title="Unreachable right now">
                <i className="fa-solid fa-circle-xmark text-[8px]" /> down
            </span>
        );
    }
    if (result.browserMs != null) {
        return (
            <span className={chip('border-cyan-500/40 bg-cyan-500/10', 'text-cyan-700 dark:text-cyan-300')} title="Measured from YOUR browser (TCP+TLS handshake ≈ 2× ping)">
                <i className="fa-solid fa-location-arrow text-[7px]" /> {result.browserMs}ms <span className="font-semibold opacity-60">you</span>
            </span>
        );
    }
    if (result.edgeMs != null) {
        return (
            <span className={chip('border-green-500/40 bg-green-500/10', 'text-green-600 dark:text-green-400')} title="Measured by our gateway (server-to-server)">
                <i className="fa-solid fa-circle text-[6px] animate-pulse text-green-500" /> {result.edgeMs}ms <span className="font-semibold opacity-60">edge</span>
            </span>
        );
    }
    return (
        <span className={chip('border-green-500/40 bg-green-500/10', 'text-green-600 dark:text-green-400')} title="Reachable">
            <i className="fa-solid fa-circle text-[6px] animate-pulse text-green-500" /> up
        </span>
    );
}

/** Per-host latency pills: browser measurement first, edge as fallback. */
export default function ServerLatency({ hosts }: { hosts: string[] }) {
    const results = useProbes(hosts);
    return (
        <span className="inline-flex flex-wrap items-center gap-1.5">
            {hosts.map((host, i) => (
                <Pill key={`${host}-${i}`} result={results[i]} />
            ))}
        </span>
    );
}

/** Dynamic ONLINE / SLOW / OFFLINE chip replacing the old hardcoded badge. */
export function ServerStatusChip({ hosts }: { hosts: string[] }) {
    const results = useProbes(hosts);

    if (!results.some(Boolean)) {
        return (
            <span className={chip('border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/5', 'text-gray-500 dark:text-gray-400')} title="Checking server status…">
                <i className="fa-solid fa-circle-notch fa-spin text-[8px]" /> Checking
            </span>
        );
    }

    if (!results.some((r) => r?.online)) {
        return (
            <span className={chip('border-red-500/40 bg-red-500/10', 'text-red-600 dark:text-red-400')} title="No endpoint responded">
                <i className="fa-solid fa-circle-xmark text-[8px]" /> Offline
            </span>
        );
    }

    const latencies = results
        .map((r) => r?.browserMs ?? r?.edgeMs ?? null)
        .filter((n): n is number => n != null);
    const best = latencies.length ? Math.min(...latencies) : null;
    const slow = best != null && best > 250;

    return (
        <span
            className={
                slow
                    ? chip('border-amber-500/40 bg-amber-500/10', 'text-amber-600 dark:text-amber-400')
                    : chip('border-green-500/40 bg-green-500/10', 'text-green-600 dark:text-green-400')
            }
            title={best != null ? `Best measured latency: ${best}ms` : 'Server reachable'}
        >
            <i className="fa-solid fa-circle text-[6px] animate-pulse text-green-500" />
            {slow ? 'Slow' : 'Online'}{best != null ? ` · ${best}ms` : ''}
        </span>
    );
}
