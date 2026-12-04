'use client';

import { useEffect, useState } from 'react';

import { GATEWAY_URL } from '../lib/gateway';

interface Health {
    ok: boolean;
    activeIrcConnections: number;
    registeredTotal: number;
    uptime: number;
}

export default function NetworkStatus() {
    const [health, setHealth] = useState<Health | null>(null);
    const [online, setOnline] = useState<boolean | null>(null);

    useEffect(() => {
        let cancelled = false;

        const poll = async () => {
            try {
                const res = await fetch(`${GATEWAY_URL}/health`, { cache: 'no-store' });
                if (!res.ok) throw new Error('bad');
                const data: Health = await res.json();
                if (!cancelled) {
                    setHealth(data);
                    setOnline(true);
                }
            } catch {
                if (!cancelled) {
                    setHealth(null);
                    setOnline(false);
                }
            }
        };

        poll();
        const id = setInterval(poll, 20000);
        return () => {
            cancelled = true;
            clearInterval(id);
        };
    }, []);

    const statusColor = online === null ? 'bg-yellow-400' : online ? 'bg-green-500' : 'bg-red-500';
    const statusText = online === null ? 'Contacting gateway...' : online ? 'System Online' : 'Checking...';

    return (
        <div className="glass-card rounded-2xl px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
                <span className="relative flex w-3 h-3">
                    <span className={`absolute inline-flex h-full w-full rounded-full ${statusColor} opacity-60 animate-ping`}></span>
                    <span className={`relative inline-flex rounded-full w-3 h-3 ${statusColor}`}></span>
                </span>
                <div>
                    <p className="font-bold text-[var(--text-primary)] text-sm">{statusText}</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                        {online === true && health
                            ? `${health.activeIrcConnections} live IRC connections · up ${Math.floor(health.uptime / 60)}m`
                            : 'IRC Gateway · port 3001'}
                    </p>
                </div>
            </div>
            <div className="flex gap-4 text-center">
                <div>
                    <p className="text-lg font-bold text-[var(--text-primary)] mono-num">{health?.activeIrcConnections ?? ' - '}</p>
                    <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">Active</p>
                </div>
                <div>
                    <p className="text-lg font-bold text-[var(--text-primary)] mono-num">3</p>
                    <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">Regions</p>
                </div>
                <div>
                    <p className="text-lg font-bold text-[var(--text-primary)] mono-num">2014</p>
                    <p className="text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">Est.</p>
                </div>
            </div>
        </div>
    );
}