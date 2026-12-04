import React from 'react';

/**
 * Numbered article inside a routing/documentation card.
 * Renders the mono section number, serif heading and a content slot.
 */
export default function DocArticle({
    no,
    title,
    children,
}: {
    no: string;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <article className="py-[28px] border-b border-[var(--border-color)] last:border-b-0 last:pb-0 first:pt-0">
            <div className="flex items-baseline gap-[14px]">
                <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--forest)]">{no}</span>
                <h2 className="font-serif font-semibold text-[22px] md:text-[24px] leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
                    {title}
                </h2>
            </div>
            <div className="mt-[16px]">{children}</div>
        </article>
    );
}
