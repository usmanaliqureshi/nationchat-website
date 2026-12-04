import { buildMetadata } from '../lib/seo';
import Link from 'next/link';

import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';
import Note from '../components/Note';

export const metadata = buildMetadata({
    title: 'Help Channel',
    description: 'Welcome to the #help channel on NationCHAT - trained crew ready to assist with IRC, accounts, registered channels, and network services.',
    path: '/help-channel',
});

const rules = [
    'Idling in the channel is not allowed.',
    'Swearing is not allowed.',
    'Keep to the topic. Unusual or off-topic conversations do not belong in #Help.',
    'We do not help with mp3s, warez, cracks, hacking or anything illegal.',
    'Ask your question and wait patiently for an answer. Do not PM the crew without permission.',
    'Do not use bold, underline or colours, and no /ame while in the channel.',
    'Do not paste links in #Help; it will get you banned.',
    'Do not abuse nickname changes while you are in this channel.',
    'We do help with reop in opless channels.',
    'If you do not need help, please stay silent and do not message any of the + or @ users.',
];

export default function HelpChannelPage() {
    return (
        <main>
            <PageHero
                eyebrow="Get assistance"
                title="#help channel."
                lede="You are welcome to join #Help and ask for assistance. We deal with any kind of IRC problem or concern, calmly, and in the open."
                meta={[
                    { label: 'Channel', value: '#help' },
                    { label: 'Hours', value: '24/7' },
                    { label: 'Reops', value: 'In channel' },
                ]}
            />

            <PageSection
                eyebrow="What we cover"
                title="Real people, real IRC problems."
                lede="Our crew is trained to assist with any IRC problem you may encounter. Ask in the channel, keep it public, and someone will pick it up."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[56px]">
                    <div className="lg:col-span-7 nc-prose">
                        <p>
                            <strong>Using IRC</strong>: from your first connection to client settings,
                            reconnecting, and understanding why something behaves the way it does.
                        </p>
                        <p>
                            <strong>Usernames and registered channels</strong>: creating your X username,
                            logging in, recovering access, and managing who can do what in your channel.
                        </p>
                        <p>
                            <strong>Network services</strong>: the bouncer fleet, vhosts, help channels and
                            the rest of the GNUWorld toolbox.
                        </p>
                        <Note>
                            Lost an op in your channel? #Help also handles reops in opless channels. State the
                            problem and wait for a reply.
                        </Note>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="nc-card p-[24px] md:p-[28px]">
                            <span className="nc-label">At a glance</span>
                            <dl className="mt-[16px] divide-y divide-[var(--border-color)]">
                                {[
                                    ['Channel', '#help'],
                                    ['Hours', '24/7, staffed by volunteers'],
                                    ['Crew', 'Trained Help Team members'],
                                    ['Follow-up', 'help@nationchat.org'],
                                ].map(([label, value]) => (
                                    <div key={label} className="flex items-baseline justify-between gap-[16px] py-[12px] first:pt-0 last:pb-0">
                                        <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">{label}</dt>
                                        <dd className="text-right text-[13.5px] leading-[21px] text-[var(--ink)]">{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageSection
                tone="alt"
                eyebrow="Channel rules"
                title="Ten rules, no surprises."
                lede="They exist so everyone gets helped quickly. Breaking them can get you muted or banned without a warning."
            >
                <div className="nc-card overflow-hidden">
                    {rules.map((r, i) => (
                        <div
                            key={r}
                            className="flex items-start gap-[16px] px-[22px] md:px-[26px] py-[15px] border-b border-[var(--border-color)] last:border-b-0"
                        >
                            <span className="mt-[2px] w-[20px] shrink-0 font-mono text-[11px] tracking-[0.08em] text-[var(--forest)] dark:text-[#7fd0a8]">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <p className="text-[14px] leading-[23px] text-[var(--text-secondary)]">{r}</p>
                        </div>
                    ))}
                </div>
            </PageSection>

            <PageSection
                eyebrow="Escalation"
                title="Lost an op, or need to report abuse?"
                lede="Two things the channel handles outside the usual setup questions."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                    <div className="nc-card p-[24px] md:p-[26px]">
                        <h3 className="font-serif text-[21px] leading-[1.3] text-[var(--ink)]">Lost an op? Get a reop</h3>
                        <p className="mt-[10px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                            #Help also helps with reops in your channel. If you lost an op, state your problem
                            in the channel and wait for an answer from a crew member.
                        </p>
                    </div>
                    <div className="nc-card p-[24px] md:p-[26px]">
                        <h3 className="font-serif text-[21px] leading-[1.3] text-[var(--ink)]">Report an abuse</h3>
                        <p className="mt-[10px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                            For anything that needs a paper trail, email{' '}
                            <a href="mailto:help@nationchat.org" className="text-[var(--accent)] underline underline-offset-[3px]">
                                help@nationchat.org
                            </a>{' '}
                            or open a formal complaint. Include times, nicknames and logs where you can.
                        </p>
                        <Link href="/account/complaints" className="nc-link mt-[14px] text-[13.5px]">
                            Open the complaints form <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Help Team · #help"
                title="Ask in the channel."
                lede="Please feel free to contact us and ask your question there. A crew member will answer as soon as they can."
                primaryHref="/webchat?channel=help"
                primaryLabel="Open in webchat"
                secondaryHref="irc://irc.nationchat.org/help"
                secondaryLabel="Connect with a client"
            />
        </main>
    );
}
