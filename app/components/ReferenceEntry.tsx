import React from 'react';

/**
 * Editorial card for command / mode references.
 * Mono tag on top, optional serif name, description, note and a
 * hairline "usage" block pinned to the bottom of the card.
 */
export default function ReferenceEntry({
    tag,
    title,
    desc,
    note,
    usage,
    children,
}: {
    tag?: string;
    title?: string;
    desc: React.ReactNode;
    note?: React.ReactNode;
    usage?: React.ReactNode;
    children?: React.ReactNode;
}) {
    return (
        <div className="nc-card nc-card-hover p-[22px] md:p-[24px] flex flex-col">
            {tag && (
                <span className="font-mono text-[14px] font-medium leading-[1.2] text-[var(--forest)] dark:text-[#7fd0a8]">
                    {tag}
                </span>
            )}
            {title && (
                <h3 className={`font-serif text-[20px] leading-[1.25] tracking-[-0.01em] text-[var(--ink)] ${tag ? 'mt-[5px]' : ''}`}>
                    {title}
                </h3>
            )}
            <p className={`text-[14px] leading-[23px] text-[var(--text-secondary)] ${tag || title ? 'mt-[12px]' : ''}`}>
                {desc}
            </p>
            {note && (
                <p className="mt-[10px] text-[13px] leading-[22px] text-[var(--text-secondary)] opacity-90">
                    {note}
                </p>
            )}
            {children}
            {usage && (
                <div className="mt-auto pt-[18px]">
                    <span className="nc-label">Usage</span>
                    <code className="mt-[7px] block overflow-x-auto rounded-[8px] border border-[var(--border-color)] bg-[var(--feature-bg)] px-[12px] py-[8px] font-mono text-[12.5px] leading-[20px] text-[var(--ink)]">
                        {usage}
                    </code>
                </div>
            )}
        </div>
    );
}
