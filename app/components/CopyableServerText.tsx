'use client';

import { useState } from 'react';

interface CopyableServerTextProps {
    address: string;
    port?: number;
    className?: string;
}

/**
 * Inherits font + colour from its parent so it works on both cream cards
 * and dark forest panels. Copies `address:port` to the clipboard.
 */
export default function CopyableServerText({ address, port = 6667, className = '' }: CopyableServerTextProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        const textToCopy = `${address}:${port}`;
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <button
            onClick={handleCopy}
            className={`group relative inline-flex items-center gap-[8px] text-left transition-colors hover:text-[var(--accent)] ${className}`}
            title={`Copy ${address}:${port}`}
        >
            <span>{address}</span>
            <span
                className={`text-[10px] transition-opacity ${
                    copied ? 'text-[var(--accent)]' : 'opacity-40 group-hover:opacity-80'
                }`}
            >
                {copied ? (
                    <i className="fa-solid fa-check" aria-hidden="true" />
                ) : (
                    <i className="fa-regular fa-copy" aria-hidden="true" />
                )}
            </span>
            {copied && (
                <span className="pointer-events-none absolute -top-7 left-0 z-20 whitespace-nowrap rounded bg-[var(--forest-ink)] px-2 py-1 text-[10.5px] font-medium text-[#f2f6f2] shadow">
                    Copied
                </span>
            )}
        </button>
    );
}
