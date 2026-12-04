import Link from 'next/link';
import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import Note from '../components/Note';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'Staff',
    description: 'Meet the dedicated team behind NationCHAT. From founders to coordinators, we are here to help since 2014.',
    path: '/staff',
});

interface StaffMember {
    name: string;
    slug: string;
    role: string;
    country: string;
    languages: string;
    status: ('s' | 'o')[];
}

const tiers: { title: string; members: StaffMember[] }[] = [
    {
        title: 'Founding members',
        members: [
            { name: 'BOSS', slug: 'boss', role: 'Founder · President · Coder · IRC Operator', country: '🇵🇰 Pakistan', languages: 'Urdu, English', status: ['s', 'o'] },
            { name: 'blacklist3d', slug: 'blacklist3d', role: 'Founder · Vice President · IRC Operator', country: '🇶🇦 Qatar', languages: 'Arabic, English', status: ['s', 'o'] },
            { name: 'Oaric', slug: 'oaric', role: 'Founder · IRC Operator', country: '🇲🇻 Maldives', languages: 'Dhivehi, English', status: ['s', 'o'] },
        ],
    },
    {
        title: 'Senior coordinators',
        members: [
            { name: 'stell', slug: 'stell', role: 'Senior Coordinator · Developer · IRC Operator', country: '🇬🇧 United Kingdom', languages: 'English', status: ['s', 'o'] },
            { name: 'ace', slug: 'ace', role: 'Senior Coordinator · IRC Operator', country: '🇬🇧 United Kingdom', languages: 'English', status: ['s', 'o'] },
        ],
    },
    {
        title: 'Coordinators',
        members: [
            { name: 'Pagal^', slug: 'pagal', role: 'Official Coordinator · IRC Operator', country: '🇵🇰 Pakistan', languages: 'Urdu, English', status: ['s', 'o'] },
        ],
    },
];

const StatusBadges = ({ status }: { status: ('s' | 'o')[] }) => (
    <span className="flex items-center justify-end gap-[6px]">
        {status.includes('s') && (
            <span
                className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[var(--forest)] text-[10px] font-bold text-[#f2f6f2]"
                title="Staff"
            >
                S
            </span>
        )}
        {status.includes('o') && (
            <span
                className="flex h-[24px] w-[24px] items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--chip-bg)] text-[10px] font-bold text-[var(--ink)]"
                title="IRC Operator"
            >
                O
            </span>
        )}
    </span>
);

export default function StaffPage() {
    return (
        <>
            <PageHero
                eyebrow="The people"
                title="Network staff."
                lede="We base staff levels on seniority, knowledge, friendliness, and helpfulness. Open a profile to say hello, or send a direct query from any IRC client."
                meta={[
                    { label: 'Listed', value: '06' },
                    { label: 'Founders', value: '03' },
                    { label: 'Since', value: '2014' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[980px] space-y-[44px] md:space-y-[52px]">
                        {tiers.map((tier) => (
                            <div key={tier.title}>
                                <div className="mb-[18px] flex flex-wrap items-baseline justify-between gap-[10px]">
                                    <h2 className="font-serif text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                                        {tier.title}
                                    </h2>
                                    <span className="nc-label">
                                        {String(tier.members.length).padStart(2, '0')}{' '}
                                        {tier.members.length === 1 ? 'member' : 'members'}
                                    </span>
                                </div>
                                <div className="nc-card overflow-hidden">
                                    <div className="divide-y divide-[var(--border-color)]">
                                        {tier.members.map((m) => (
                                            <Link
                                                key={m.name}
                                                href={`/staff/${m.slug}`}
                                                className="grid grid-cols-1 items-center gap-x-[24px] gap-y-[6px] px-[22px] py-[18px] transition-colors hover:bg-[var(--feature-bg)] md:grid-cols-[minmax(0,1.5fr)_minmax(0,0.9fr)_minmax(0,1fr)_auto]"
                                            >
                                                <span className="flex flex-col">
                                                    <span className="font-serif text-[18px] leading-[1.2] text-[var(--ink)]">
                                                        {m.name}
                                                    </span>
                                                    <span className="mt-[2px] text-[13.5px] text-[var(--text-secondary)]">
                                                        {m.role}
                                                    </span>
                                                </span>
                                                <span className="flex flex-wrap items-baseline gap-x-[8px] text-[14px] text-[var(--ink)]">
                                                    <span className="md:hidden nc-label">Country</span>
                                                    {m.country}
                                                </span>
                                                <span className="flex flex-wrap items-baseline gap-x-[8px] text-[14px] text-[var(--text-secondary)]">
                                                    <span className="md:hidden nc-label">Languages</span>
                                                    {m.languages}
                                                </span>
                                                <StatusBadges status={m.status} />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}

                        <Note>
                            <strong className="font-semibold text-[var(--ink)]">S</strong> is a staff badge,{' '}
                            <strong className="font-semibold text-[var(--ink)]">O</strong> marks an IRC Operator. Every
                            profile has a chat button, and you can always message a nick directly with{' '}
                            <code className="font-mono text-[13px]">/query nick</code>.
                        </Note>
                    </div>
                </div>
            </section>

            <PageCta
                eyebrow="Join the team"
                title="Want your name on this page?"
                lede="Start by helping in #help, stay friendly, and watch the applications page. Every coordinator began as a regular user."
                primaryHref="/applications"
                primaryLabel="Browse applications"
                secondaryHref="/help"
                secondaryLabel="Start in #help"
            />
        </>
    );
}
