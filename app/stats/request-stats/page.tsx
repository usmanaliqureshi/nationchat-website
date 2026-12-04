import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';
import PageCta from '../../components/PageCta';

export const metadata = buildMetadata({
    title: 'Request Stats',
    description: 'Request Butler, the official stats bot, to generate free statistics for your NationCHAT channel.',
    path: '/stats/request-stats',
});

const steps = [
    {
        title: 'Invite the bot',
        text: 'Ask Butler into your channel. Butler is the official stats bot of the NationCHAT network and generates all channel statistics.',
    },
    {
        title: 'Set it up',
        text: 'Configure your channel using the stats commands. Pick a layout and a language with $stats layout and $stats lang inside the bot.',
    },
    {
        title: 'Wait for generation',
        text: 'The service is free of charge, so statistics are re-generated as often as possible, usually between ten and twelve hours depending on the amount calculated.',
    },
    {
        title: 'Share your stats',
        text: 'Once generated, your channel gets its own public stats page that you can link from the channel topic or your website.',
    },
];

export default function RequestStatsPage() {
    return (
        <>
            <PageHero
                eyebrow="Channel statistics"
                title="Request stats."
                lede="Request Butler to start generating free statistics for your channel. The same service every NationCHAT channel already uses."
                meta={[
                    { label: 'Bot', value: 'Butler' },
                    { label: 'Setup', value: '04 steps' },
                    { label: 'Cost', value: 'Free' },
                ]}
            />

            <PageSection
                eyebrow="Setup"
                title="Four steps to live stats."
                lede="Butler generates stats with pisg and publishes them as public web pages. The whole setup happens in-channel."
            >
                <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
                    {steps.map((s, i) => (
                        <div key={s.title} className="nc-card p-[26px]">
                            <span className="font-serif text-[22px] leading-none text-[var(--accent)]">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="mt-[14px] font-serif text-[20px] leading-[1.25] text-[var(--ink)]">{s.title}</h3>
                            <p className="mt-[8px] text-[14.5px] leading-[24px] text-[var(--text-secondary)]">{s.text}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-[32px] max-w-[760px]">
                    <Note>
                        Questions about the service? Read the{' '}
                        <Link href="/stats/stats-faq" className="nc-link">
                            Stats FAQ
                        </Link>{' '}
                        or check the full{' '}
                        <Link href="/stats/stats-commands" className="nc-link">
                            Bot Commands
                        </Link>{' '}
                        list.
                    </Note>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Stats bot · Butler"
                title="Ready when you are."
                lede="Ping #help if you want a hand wiring Butler into your channel. Setup is quick and the stats are free forever."
                primaryHref="/webchat?channel=help"
                primaryLabel="Ask in #help"
                secondaryHref="/stats"
                secondaryLabel="Stats home"
            />
        </>
    );
}
