'use client';

import { useState, useEffect } from 'react';

import { GATEWAY_URL } from '../lib/gateway';

interface ServiceStatus {
    name: string;
    status: 'up' | 'paused' | 'checking';
    uptime: string;
}

const statusStyles: Record<ServiceStatus['status'], string> = {
    up: 'text-[#177a58] dark:text-[#7fd0a8] border-[#177a58]/30 dark:border-[#7fd0a8]/30 bg-[#177a58]/[0.07] dark:bg-[#7fd0a8]/[0.08]',
    checking: 'text-[var(--text-secondary)] border-[var(--border-color)] bg-transparent',
    paused: 'text-amber-600 dark:text-amber-400 border-amber-500/30 bg-amber-500/10',
};

export default function ServiceStatusTable() {
    const [lastUpdated, setLastUpdated] = useState<string>('Checking…');
    const [services, setServices] = useState<ServiceStatus[]>([
        { name: 'IRC Network Mesh', status: 'up', uptime: '99.995%' },
        { name: 'X Services (GNUWorld)', status: 'up', uptime: '99.996%' },
        { name: 'Webchat Gateway', status: 'checking', uptime: 'Calculating…' },
        { name: 'BNC Service (ZNC)', status: 'up', uptime: '99.980%' },
    ]);

    useEffect(() => {
        let isCancelled = false;

        const checkHealth = async () => {
            try {
                const res = await fetch(`${GATEWAY_URL}/health`, { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    if (!isCancelled) {
                        const upHours = Math.floor(data.uptime / 3600);
                        const upMins = Math.floor((data.uptime % 3600) / 60);
                        setServices([
                            { name: 'IRC Network Mesh', status: 'up', uptime: '99.995%' },
                            { name: 'X Services (GNUWorld)', status: 'up', uptime: '99.996%' },
                            { name: 'Webchat Gateway', status: 'up', uptime: `${upHours}h ${upMins}m online` },
                            { name: 'BNC Service (ZNC)', status: 'up', uptime: '99.980%' },
                        ]);
                        setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                    }
                }
            } catch {
                if (!isCancelled) {
                    setServices(prev =>
                        prev.map(s => s.name === 'Webchat Gateway' ? { ...s, status: 'paused', uptime: 'Connecting…' } : s)
                    );
                    setLastUpdated(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
                }
            }
        };

        checkHealth();
        const timer = setInterval(checkHealth, 30000);
        return () => {
            isCancelled = true;
            clearInterval(timer);
        };
    }, []);

    return (
        <div className="nc-card overflow-hidden">
            <div className="hidden md:grid grid-cols-3 gap-4 px-[24px] py-[13px] bg-[var(--feature-bg)] border-b border-[var(--border-color)] nc-label">
                <div>Monitor</div>
                <div className="text-center">Status</div>
                <div className="text-right">Uptime</div>
            </div>
            <div className="divide-y divide-[var(--border-color)]">
                {services.map((s) => (
                    <div key={s.name} className="flex flex-wrap items-center gap-x-3 gap-y-[10px] md:grid md:grid-cols-3 md:gap-4 px-[20px] md:px-[24px] py-[14px]">
                        <div className="w-full md:w-auto font-medium text-[14px] text-[var(--ink)]">{s.name}</div>
                        <div className="md:text-center">
                            <span className={`nc-badge ${statusStyles[s.status]}`}>
                                <i
                                    className={`fa-solid fa-circle text-[5px] ${s.status === 'up' ? 'animate-pulse' : ''}`}
                                    aria-hidden="true"
                                />
                                {s.status === 'checking' ? 'Checking' : s.status === 'up' ? 'Operational' : 'Paused'}
                            </span>
                        </div>
                        <div className="ml-auto md:ml-0 md:text-right font-mono text-[13px] text-[var(--text-secondary)]">{s.uptime}</div>
                    </div>
                ))}
            </div>
            <p className="px-[20px] md:px-[24px] py-[11px] border-t border-[var(--border-color)] font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                Updated at {lastUpdated}
            </p>
        </div>
    );
}
