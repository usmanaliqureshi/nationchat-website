import React from 'react';

type Meta = { label: string; value: React.ReactNode };

/**
 * Editorial page header used by every inner page:
 * mono eyebrow, serif headline, lede and an optional meta column.
 */
export default function PageHero({
    eyebrow,
    title,
    lede,
    meta,
    children,
}: {
    eyebrow: string;
    title: React.ReactNode;
    lede?: React.ReactNode;
    meta?: Meta[];
    children?: React.ReactNode;
}) {
    return (
        <section className="bg-[var(--hero-bg)] border-b border-[var(--border-color)]">
            <div className="nc-container pt-[48px] md:pt-[64px] pb-[44px] md:pb-[60px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px] items-end">
                    <div className="lg:col-span-8">
                        <span className="eyebrow">{eyebrow}</span>
                        <h1 className="mt-[16px] font-serif font-semibold text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.04] tracking-[-0.025em] text-[var(--ink)]">
                            {title}
                        </h1>
                        {lede && (
                            <p className="mt-[18px] max-w-[680px] text-[16.5px] md:text-[18px] leading-[29px] text-[var(--text-secondary)]">
                                {lede}
                            </p>
                        )}
                        {children && (
                            <div className="mt-[26px] flex flex-wrap items-center gap-[12px]">{children}</div>
                        )}
                    </div>
                    {meta && meta.length > 0 && (
                        <div className="lg:col-span-4 lg:border-l lg:border-[var(--border-color)] lg:pl-[40px]">
                            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-[16px] lg:gap-[15px]">
                                {meta.map((m) => (
                                    <div key={m.label}>
                                        <dt className="nc-label">{m.label}</dt>
                                        <dd className="mt-[3px] font-serif text-[20px] leading-[1.2] text-[var(--ink)]">
                                            {m.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
