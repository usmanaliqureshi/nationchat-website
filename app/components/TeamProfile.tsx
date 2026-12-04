import Link from 'next/link';
import React from 'react';
import PageHero from './PageHero';
import PageSection from './PageSection';
import PageCta from './PageCta';

export type TeamMember = {
    name: string;
    role: string;
    position: string;
    location: string;
    /** Email or language list shown as the second chip. */
    extra?: string;
    /** Highlight as an open position instead of a person. */
    open?: boolean;
    /** Link the member name to their staff profile. */
    href?: string;
};

/**
 * Shared editorial layout for every /teams/<name> page.
 */
export default function TeamProfile({
    title,
    lede,
    channel,
    contact,
    intro,
    members,
    cta,
}: {
    title: string;
    lede: string;
    channel: string;
    contact?: string;
    intro: React.ReactNode;
    members: TeamMember[];
    cta: { href: string; label: string; secondaryHref?: string; secondaryLabel?: string };
}) {
    return (
        <>
            <PageHero
                eyebrow="Network team"
                title={title}
                lede={lede}
                meta={[
                    { label: 'Channel', value: channel },
                    { label: 'Members', value: String(members.length) },
                    ...(contact ? [{ label: 'Contact', value: contact }] : []),
                ]}
            />
            <PageSection eyebrow="The work" title="What we do.">
                <div className="max-w-[760px] nc-prose">{intro}</div>
            </PageSection>
            <PageSection eyebrow="The team" title="Who you will meet." tone="alt">
                <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
                    {members.map((m) => (
                        <div
                            key={m.name}
                            className={`flex h-full flex-col rounded-[14px] border p-[24px] ${m.open ? 'border-dashed border-[#335a4766] bg-[var(--bg-alt)]' : 'border-[var(--border-color)] bg-[var(--card-bg)]'}`}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-[10px]">
                                {m.href ? (
                                    <Link href={m.href} className="font-serif text-[20px] leading-[1.2] text-[var(--ink)] hover:text-[var(--forest)]">
                                        {m.name}
                                    </Link>
                                ) : (
                                    <h3 className="font-serif text-[20px] leading-[1.2] text-[var(--ink)]">{m.name}</h3>
                                )}
                                <span className={m.open ? 'nc-badge-accent' : 'nc-badge'}>{m.position}</span>
                            </div>
                            <p className="mt-[10px] text-[14.5px] leading-[24px] text-[var(--text-secondary)]">
                                {m.role}
                            </p>
                            <div className="mt-auto pt-[16px]">
                                <div className="flex flex-wrap items-center gap-[10px] border-t border-[var(--border-color)] pt-[14px] text-[13px]">
                                    <span className="text-[var(--text-secondary)]">{m.location}</span>
                                    {m.open ? (
                                        <Link href="/applications" className="nc-link ml-auto font-medium">
                                            Apply now →
                                        </Link>
                                    ) : (
                                        m.extra && <span className="font-mono text-[12px] text-[var(--text-secondary)]">{m.extra}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </PageSection>
            <PageCta
                eyebrow={`Network team · ${channel}`}
                title="Want to help run this?"
                lede="Join the channel, watch how the team works, and pitch in. Every member started as a regular user."
                primaryHref={cta.href}
                primaryLabel={cta.label}
                secondaryHref={cta.secondaryHref ?? '/help'}
                secondaryLabel={cta.secondaryLabel ?? 'Help topics'}
            />
        </>
    );
}
