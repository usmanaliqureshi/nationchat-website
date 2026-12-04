import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Members | Routing Committee',
    description: 'The current members of the NationCHAT Routing Committee - the team responsible for server links.',
    path: '/routing/members',
});

const members = [
    {
        name: 'blacklist3d',
        roles: 'founder, network support, irc operator',
        email: 'blacklist3d [at] nationchat.org',
        position: 'Secretary',
        country: 'Qatar',
    },
    {
        name: 'BOSS',
        roles: 'founder, president, coder, irc operator',
        email: 'boss [at] nationchat.org',
        position: 'Member',
        country: 'Pakistan',
    },
    {
        name: 'Oaric',
        roles: 'founder, vice president, irc operator',
        email: 'oaric [at] nationchat.org',
        position: 'Member',
        country: 'Republic of Maldives',
    },
];

export default function RoutingMembersPage() {
    return (
        <main>
            <PageHero
                eyebrow="The committee"
                title="Routing members."
                lede="The people responsible for reviewing, selecting and maintaining every server link into the NationCHAT network."
                meta={[
                    { label: 'Members', value: '03' },
                    { label: 'Secretary', value: 'blacklist3d' },
                    { label: 'Channel', value: '#Routing-Com' },
                ]}
            />

            <PageSection
                eyebrow="Profiles"
                title="Who sits on the committee."
                lede="Three network founders share the routing work. The Secretary coordinates committee activity and correspondence."
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
                    {members.map((member, index) => (
                        <article key={member.name} className="nc-card p-[26px] flex flex-col">
                            <div className="flex items-center justify-between gap-[12px]">
                                <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--forest)]">
                                    MEMBER {String(index + 1).padStart(2, '0')}
                                </span>
                                <span className="nc-badge">{member.position}</span>
                            </div>
                            <h2 className="mt-[14px] font-serif font-semibold text-[24px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                                {member.name}
                            </h2>
                            <p className="mt-[8px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{member.roles}</p>
                            <dl className="mt-auto pt-[20px] border-t border-[var(--border-color)] space-y-[10px]">
                                <div>
                                    <dt className="nc-label">Email</dt>
                                    <dd className="mt-[2px] font-mono text-[11.5px] leading-[18px] text-[var(--ink)] break-all">{member.email}</dd>
                                </div>
                                <div>
                                    <dt className="nc-label">Country</dt>
                                    <dd className="mt-[2px] text-[13.5px] text-[var(--ink)]">{member.country}</dd>
                                </div>
                            </dl>
                        </article>
                    ))}
                </div>

                <div className="mt-[28px] md:mt-[32px]">
                    <Note>
                        The Secretary coordinates all Routing Committee activities. Questions about the linking process can be directed to{' '}
                        <span className="font-mono text-[12px] text-[var(--ink)]">routing-com [at] nationchat.org</span>, or answered in the{' '}
                        <Link href="/routing/documentation/" className="nc-link font-medium">
                            documentation
                        </Link>
                        .
                    </Note>
                </div>
            </PageSection>
        </main>
    );
}
