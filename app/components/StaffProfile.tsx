import Link from 'next/link';
import PageHero from './PageHero';

export type StaffFact = {
    label: string;
    value: string;
    href?: string;
    linkText?: string;
};

/**
 * Shared editorial layout for every /staff/<nick> profile page.
 */
export default function StaffProfile({
    name,
    role,
    bio,
    facts,
}: {
    name: string;
    role: string;
    bio: string;
    facts: StaffFact[];
}) {
    const website = facts.find((f) => f.href && f.linkText);

    return (
        <>
            <PageHero
                eyebrow="Staff member"
                title={name}
                lede={role}
                meta={[
                    { label: 'Status', value: 'Official staff' },
                    {
                        label: 'Chat',
                        value: <span className="font-mono text-[15px] tracking-[-0.01em]">/query {name}</span>,
                    },
                ]}
            />
            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[860px]">
                        <div className="nc-card p-[28px] md:p-[36px]">
                            <div className="flex items-center gap-[18px] border-b border-[var(--border-color)] pb-[24px]">
                                <span className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[12px] bg-[var(--forest)] font-serif text-[24px] text-[#f2f6f2]">
                                    {name[0].toUpperCase()}
                                </span>
                                <div>
                                    <h2 className="font-serif text-[24px] leading-[1.15] tracking-[-0.01em] text-[var(--ink)]">
                                        {name}
                                    </h2>
                                    <p className="mt-[4px] text-[14.5px] text-[var(--text-secondary)]">
                                        Official NationCHAT staff
                                    </p>
                                </div>
                            </div>

                            <p className="mt-[24px] text-[16px] md:text-[16.5px] leading-[29px] text-[var(--text-secondary)]">
                                {bio}
                            </p>

                            <dl className="mt-[28px] border-t border-[var(--border-color)]">
                                {facts.map((f) => (
                                    <div
                                        key={f.label}
                                        className="grid grid-cols-1 gap-[4px] border-b border-[var(--border-color)] py-[15px] last:border-b-0 sm:grid-cols-[190px_1fr] sm:gap-[20px]"
                                    >
                                        <dt className="nc-label pt-[4px]">{f.label}</dt>
                                        <dd className="text-[15.5px] leading-[26px] text-[var(--ink)]">
                                            {f.href ? (
                                                <a href={f.href} className="nc-link">
                                                    {f.linkText ?? f.value}
                                                </a>
                                            ) : (
                                                f.value
                                            )}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className="mt-[28px] flex flex-wrap items-center gap-[12px]">
                            <Link
                                href={`/webchat?nick=${encodeURIComponent(name)}`}
                                className="btn-primary h-[44px] rounded-[9px] px-[22px] inline-flex items-center text-[14.5px] font-semibold"
                            >
                                Chat with {name}
                            </Link>
                            {website?.href && (
                                <a
                                    href={website.href}
                                    className="btn-ghost h-[44px] rounded-[9px] px-[22px] inline-flex items-center text-[14.5px] font-semibold"
                                >
                                    Website
                                </a>
                            )}
                            <Link
                                href="/staff"
                                className="ml-auto text-[14.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--ink)] transition-colors"
                            >
                                ← All staff
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
