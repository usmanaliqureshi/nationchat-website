import Link from 'next/link';
import React from 'react';

const isExternal = (href: string) => /^(https?:|irc:|mailto:|tel:)/.test(href);

/**
 * Shared closing CTA panel - same dark forest language as the homepage.
 */
export default function PageCta({
    eyebrow = 'Open relay · Real people',
    title,
    lede,
    primaryHref,
    primaryLabel,
    secondaryHref,
    secondaryLabel,
}: {
    eyebrow?: string;
    title: string;
    lede?: string;
    primaryHref: string;
    primaryLabel: string;
    secondaryHref?: string;
    secondaryLabel?: string;
}) {
    return (
        <section className="bg-[var(--feature-bg)] border-t border-[var(--border-color)] py-[64px] md:py-[84px]">
            <div className="nc-container">
                <div className="rounded-[18px] border border-transparent dark:border-white/10 bg-[var(--forest-ink)] text-[#f2f6f2] px-[28px] py-[42px] md:px-[56px] md:py-[56px] relative overflow-hidden">
                    <div
                        className="absolute inset-0 pointer-events-none opacity-60"
                        style={{
                            background:
                                'radial-gradient(60% 90% at 50% 0%, rgba(63,160,120,0.22) 0%, rgba(28,54,43,0) 70%)',
                        }}
                    />
                    <div className="relative text-center">
                        <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8fd0b4]">
                            {eyebrow}
                        </span>
                        <h2 className="mt-[14px] font-serif font-semibold text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.02em] text-[#f4f8f6]">
                            {title}
                        </h2>
                        {lede && (
                            <p className="mt-[12px] text-[15.5px] md:text-[16.5px] leading-[27px] text-[#b8cfc3] max-w-[560px] mx-auto">
                                {lede}
                            </p>
                        )}
                        <div className="mt-[26px] flex flex-wrap items-center justify-center gap-[14px]">
                            <Link
                                href={primaryHref}
                                className="h-[44px] px-[24px] rounded-[9px] bg-[#f4f7f4] hover:bg-white text-[#1c362b] inline-flex items-center gap-[9px] text-[14.5px] font-semibold transition-colors"
                            >
                                {primaryLabel}
                            </Link>
                            {secondaryHref && secondaryLabel && isExternal(secondaryHref) && (
                                <a
                                    href={secondaryHref}
                                    className="h-[44px] px-[24px] rounded-[9px] border border-[#4d7a63] hover:border-[#8fd0b4] text-[#f2f6f2] inline-flex items-center gap-[9px] text-[14.5px] font-medium transition-colors"
                                >
                                    {secondaryLabel}
                                </a>
                            )}
                            {secondaryHref && secondaryLabel && !isExternal(secondaryHref) && (
                                <Link
                                    href={secondaryHref}
                                    className="h-[44px] px-[24px] rounded-[9px] border border-[#4d7a63] hover:border-[#8fd0b4] text-[#f2f6f2] inline-flex items-center gap-[9px] text-[14.5px] font-medium transition-colors"
                                >
                                    {secondaryLabel}
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
