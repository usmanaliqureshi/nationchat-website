import { buildMetadata } from '../../lib/seo';

import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Help Channels',
    description: 'Official and unofficial NationCHAT help channels - #Help, #Bots, #NationBNC, plus Romanian and Spanish help channels.',
    path: '/help/help-channels',
});

const official = [
    {
        channel: '#Help',
        desc: 'General help, channel services and usernames, mIRC help, and abusive matters.',
        manager: 'Oaric',
        lang: 'English',
    },
    {
        channel: '#Bots',
        desc: 'Support with assigning a bot to your channel. Discuss, develop or learn about NationCHAT IRC bots of all functions.',
        manager: 'ace',
        lang: 'English',
    },
    {
        channel: '#NationBNC',
        desc: 'If your ZNC is not connecting to a server, or if you want help with commands and bouncer setup.',
        manager: 'Stell',
        lang: 'English',
    },
    {
        channel: '#Routing-Com',
        desc: 'This is not a help channel. It only provides general information about the NationCHAT Routing Committee.',
        manager: 'blacklist3d',
        lang: 'English',
    },
];

const unofficial = [
    {
        channel: '#Ajutor',
        desc: 'General help, services help and administration, mIRC help and scripting in Romanian.',
        manager: 'BOSS',
        lang: 'Romanian',
    },
    {
        channel: '#Ayuda',
        desc: 'General help, services help and administration, mIRC help and scripting in Spanish.',
        manager: 'ShMaIn',
        lang: 'Spanish',
    },
];

function ChannelCard({
    channel,
    desc,
    manager,
    lang,
}: {
    channel: string;
    desc: string;
    manager: string;
    lang: string;
}) {
    return (
        <div className="nc-card nc-card-hover p-[24px] md:p-[26px] flex flex-col">
            <div className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[8px]">
                <a
                    href={`/webchat?channel=${channel.slice(1).toLowerCase()}`}
                    className="font-mono text-[16px] leading-[22px] text-[var(--forest)] hover:underline hover:underline-offset-[3px] dark:text-[#7fd0a8]"
                >
                    {channel}
                </a>
                <span className="nc-badge">{lang}</span>
            </div>
            <p className="mt-[10px] text-[13.5px] leading-[23px] text-[var(--text-secondary)]">{desc}</p>
            <div className="mt-auto pt-[18px]">
                <div className="flex items-center justify-between gap-[16px] border-t border-[var(--border-color)] pt-[13px]">
                    <p className="text-[12px] leading-[18px] text-[var(--text-secondary)]">
                        Manager{' '}
                        <a
                            href={`/staff/${manager.toLowerCase()}`}
                            className="text-[var(--ink)] hover:text-[var(--accent)]"
                        >
                            {manager}
                        </a>
                    </p>
                    <a
                        href={`/webchat?channel=${channel.slice(1).toLowerCase()}`}
                        className="inline-flex items-center gap-[6px] text-[12.5px] font-medium text-[var(--accent)] hover:underline hover:underline-offset-[3px]"
                    >
                        Open <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default function HelpChannelsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Where to ask"
                title="Help channels."
                lede="The right channel for every kind of question, from general help to bots, bouncers and non-English support."
                meta={[
                    { label: 'Official', value: `${official.length}` },
                    { label: 'Unofficial', value: `${unofficial.length}` },
                    { label: 'Languages', value: '3' },
                ]}
            />

            <PageSection
                eyebrow="Official support"
                title="Run by the Help Team."
                lede="These are the network's official support venues. Ask in the channel, keep it public, and wait for a crew member."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                    {official.map((ch) => (
                        <ChannelCard key={ch.channel} {...ch} />
                    ))}
                </div>
            </PageSection>

            <PageSection
                tone="alt"
                eyebrow="Community"
                title="Help in other languages."
                lede="Maintained by NationCHAT staff, but not official support venues. Same people, different languages."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                    {unofficial.map((ch) => (
                        <ChannelCard key={ch.channel} {...ch} />
                    ))}
                </div>
                <div className="mt-[28px]">
                    <Note>
                        If you are not sure where to start, use{' '}
                        <span className="font-mono text-[var(--ink)]">#Help</span>. They will point you to the right
                        channel if another team is better suited to the question.
                    </Note>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Help Team · #Help"
                title="One channel to start with."
                lede="General questions, account problems, channel services. #Help takes them all, 24/7."
                primaryHref="/webchat?channel=help"
                primaryLabel="Join #Help"
                secondaryHref="/help"
                secondaryLabel="All help topics"
            />
        </main>
    );
}
