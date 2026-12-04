import React from 'react';

/**
 * Standard inner-page band: nc-container, editorial heading block and
 * either the page background or the muted feature background.
 */
export default function PageSection({
    eyebrow,
    title,
    lede,
    actions,
    tone = 'main',
    children,
    className = '',
}: {
    eyebrow?: string;
    title?: React.ReactNode;
    lede?: React.ReactNode;
    actions?: React.ReactNode;
    tone?: 'main' | 'alt';
    children: React.ReactNode;
    className?: string;
}) {
    const bg =
        tone === 'alt'
            ? 'bg-[var(--feature-bg)] border-y border-[var(--border-color)]'
            : 'bg-[var(--bg-main)]';

    return (
        <section className={`${bg} py-[64px] md:py-[84px] ${className}`}>
            <div className="nc-container">
                {(eyebrow || title || lede) && (
                    <div className="flex flex-wrap items-end justify-between gap-[20px] mb-[40px] md:mb-[46px]">
                        <div className="max-w-[760px]">
                            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
                            {title && (
                                <h2 className="mt-[16px] font-serif font-semibold text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                                    {title}
                                </h2>
                            )}
                            {lede && (
                                <p className="mt-[16px] text-[16.5px] md:text-[17.5px] leading-[28px] text-[var(--text-secondary)]">
                                    {lede}
                                </p>
                            )}
                        </div>
                        {actions}
                    </div>
                )}
                {children}
            </div>
        </section>
    );
}
