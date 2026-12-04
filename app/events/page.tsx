import Link from 'next/link';
import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'Events Calendar',
    description: 'Upcoming events on NationCHAT - trivia nights, themed hunts, movie nights, and more.',
    path: '/events',
});

interface Event {
    date: string;
    month: string;
    title: string;
    channel: string;
    time: string;
    desc: string;
    tag: string;
}

const events: Event[] = [
    {
        date: '22', month: 'FEB', title: 'Friday Feels: Trivia Night', channel: '#NationCHAT', time: '20:00 UTC',
        desc: 'Team trivia in #NationCHAT. Winners earn exclusive vhosts. Hosted by the Help Team.',
        tag: 'Trivia',
    },
    {
        date: '28', month: 'FEB', title: 'Global Scavenger Hunt', channel: '#Hunt', time: '16:00 UTC',
        desc: 'Clues hidden across channels all weekend. Grand prize: premium ZNC bouncer + custom vhost bundle.',
        tag: 'Event',
    },
    {
        date: '07', month: 'MAR', title: 'Retro IRC Movie Night', channel: '#movies', time: '19:00 UTC',
        desc: 'We stream a classic and chat along live. Popcorn strictly optional, fun mandatory.',
        tag: 'Movie',
    },
    {
        date: '21', month: 'MAR', title: 'IdleRPG Tournament Finals', channel: '#idlerpg', time: '18:00 UTC',
        desc: 'Top IdleRPG players battle for the seasonal crown. New players welcome. Climbing starts now.',
        tag: 'Game',
    },
    {
        date: '04', month: 'APR', title: 'New Member Welcome Week', channel: '#help', time: 'All week',
        desc: 'New to IRC? Meet staff, get registered, claim a free vhost, and learn the ropes all week long.',
        tag: 'Welcome',
    },
];

const next = events[0];
const rest = events.slice(1);

export default function EventsPage() {
    return (
        <>
            <PageHero
                eyebrow="Community calendar"
                title="Events calendar."
                lede="From trivia nights to movie marathons, there is always something happening on NationCHAT. All times are UTC, and everyone is welcome."
                meta={[
                    { label: 'Upcoming', value: '05' },
                    { label: 'Timezone', value: 'UTC' },
                    { label: 'Hosted by', value: 'The teams' },
                ]}
            />

            <PageSection eyebrow="Up next" title="The next one on the calendar.">
                <div className="nc-card flex flex-col gap-[24px] p-[28px] md:flex-row md:items-center md:gap-[32px] md:p-[32px]">
                    <div className="flex h-[92px] w-[92px] shrink-0 flex-col items-center justify-center rounded-[14px] border border-[var(--border-color)] bg-[var(--feature-bg)]">
                        <span className="font-serif text-[34px] leading-none text-[var(--ink)]">{next.date}</span>
                        <span className="mt-[5px] font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                            {next.month}
                        </span>
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-[10px]">
                            <span className="nc-badge-accent">{next.tag}</span>
                            <span className="font-mono text-[12px] text-[var(--text-secondary)]">{next.time}</span>
                        </div>
                        <h3 className="mt-[12px] font-serif text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                            {next.title}
                        </h3>
                        <p className="mt-[8px] max-w-[560px] text-[15px] leading-[25px] text-[var(--text-secondary)]">
                            {next.desc}
                        </p>
                        <p className="mt-[12px] font-mono text-[12.5px] text-[var(--text-secondary)]">{next.channel}</p>
                    </div>
                    <Link
                        href={`/webchat?channel=${next.channel.slice(1)}`}
                        className="btn-primary h-[44px] shrink-0 rounded-[9px] px-[22px] inline-flex items-center justify-center text-[14.5px] font-semibold"
                    >
                        Join now
                    </Link>
                </div>
            </PageSection>

            <PageSection eyebrow="Later this season" title="The rest of the calendar." tone="alt">
                <div className="nc-card overflow-hidden">
                    <div className="divide-y divide-[var(--border-color)]">
                        {rest.map((ev) => (
                            <Link
                                key={ev.title}
                                href={`/webchat?channel=${ev.channel.slice(1)}`}
                                className="grid grid-cols-1 items-center gap-x-[24px] gap-y-[10px] px-[22px] py-[20px] transition-colors hover:bg-[var(--feature-bg)] sm:grid-cols-[56px_minmax(0,1fr)_auto]"
                            >
                                <span className="flex h-[52px] w-[52px] flex-col items-center justify-center rounded-[10px] border border-[var(--border-color)] bg-[var(--bg-main)]">
                                    <span className="font-serif text-[18px] leading-none text-[var(--ink)]">{ev.date}</span>
                                    <span className="mt-[3px] font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                                        {ev.month}
                                    </span>
                                </span>
                                <span className="flex min-w-0 flex-col">
                                    <span className="flex flex-wrap items-center gap-[10px]">
                                        <span className="nc-badge">{ev.tag}</span>
                                        <span className="font-mono text-[11.5px] text-[var(--text-secondary)]">{ev.time}</span>
                                    </span>
                                    <span className="mt-[6px] font-serif text-[18px] leading-[1.25] text-[var(--ink)]">
                                        {ev.title}
                                    </span>
                                    <span className="mt-[3px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                                        {ev.desc}
                                    </span>
                                </span>
                                <span className="font-mono text-[12.5px] text-[var(--forest)]">
                                    {ev.channel} →
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Community run"
                title="Want to host an event?"
                lede="Trivia, hunts, movie nights, tournaments. If you can run it, we will put it on this calendar. Pitch it in #help and bring the idea."
                primaryHref="/webchat?channel=help"
                primaryLabel="Pitch it in #help"
                secondaryHref="/help"
                secondaryLabel="Help topics"
            />
        </>
    );
}
