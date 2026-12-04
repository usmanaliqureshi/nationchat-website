import React from 'react';

/**
 * Sticky in-page table of contents used by document pages.
 * Collapses to a horizontal chip strip under the lg breakpoint.
 */
export default function TocNav({ items }: { items: { id: string; label: string }[] }) {
    return (
        <div className="lg:sticky lg:top-[132px]">
            <span className="nc-label">On this page</span>
            <ol className="mt-[16px] flex gap-[8px] overflow-x-auto pb-[4px] lg:block lg:overflow-visible lg:pb-0">
                {items.map((item, index) => (
                    <li key={item.id}>
                        <a
                            href={`#${item.id}`}
                            className="group flex items-baseline gap-[12px] whitespace-nowrap lg:whitespace-normal py-[9px] lg:border-b lg:border-[var(--border-color)]"
                        >
                            <span className="font-mono text-[10.5px] tracking-[0.08em] text-[var(--forest)]">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="text-[13.5px] lg:text-[14px] text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors">
                                {item.label}
                            </span>
                        </a>
                    </li>
                ))}
            </ol>
        </div>
    );
}
