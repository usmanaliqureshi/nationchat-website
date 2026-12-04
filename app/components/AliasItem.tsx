'use client';

import { useState } from 'react';

interface AliasItemProps {
    label: string;
    value: string;
    details?: string;
}

export default function AliasItem({ label, value, details }: AliasItemProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <button
            onClick={handleCopy}
            className="nc-card nc-card-hover w-full p-[20px] text-left"
            title={`Copy ${value}`}
        >
            <span className="flex items-center justify-between gap-[12px]">
                <span className="nc-label">{label}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    {copied ? 'Copied' : 'Copy'}
                </span>
            </span>
            <span className="mt-[8px] block break-all font-mono text-[14px] text-[var(--ink)]">{value}</span>
            {details && (
                <span className="mt-[6px] block text-[13px] leading-[21px] text-[var(--text-secondary)]">{details}</span>
            )}
        </button>
    );
}
