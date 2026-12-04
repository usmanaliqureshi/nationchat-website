import Link from 'next/link';
import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'Forums',
    description: 'The NationCHAT community hub - lively discussion happens live in our IRC channels.',
    path: '/forums',
});

const boards = [
    { name: 'General chat', channel: 'NationCHAT', desc: 'The main channel. The place where fun begins. Meet everyone here.', threads: '∞ active' },
    { name: 'Help & support', channel: 'help', desc: 'Questions, commands, services, and anything you are stuck on.', threads: '24/7 staffed' },
    { name: 'Events & fun', channel: 'events', desc: 'Trivia, hunts, movie nights and community-run activities.', threads: 'Weekly' },
    { name: 'IdleRPG', channel: 'IdleRPG', desc: 'The home channel of our idle RPG: quests, loot and leaderboards.', threads: 'Always running' },
    { name: 'Bots & development', channel: 'bots', desc: 'Show off your bots, share scripts, and chat about IRC dev.', threads: 'Active' },
    { name: 'Routing & infrastructure', channel: 'routing-com', desc: 'Server links, topology, and network engineering talk.', threads: 'Committee' },
];

export default function ForumsPage() {
    return (
        <>
            <PageHero
                eyebrow="Community hub"
                title="Community forums."
                lede="Every thread is a channel. Discussion on NationCHAT is live-flavored. Instead of posting and waiting, you join a channel and the conversation is already there. Pick a board below."
                meta={[
                    { label: 'Boards', value: '06' },
                    { label: 'Format', value: 'IRC' },
                    { label: 'Home', value: '#NationCHAT' },
                ]}
            />

            <PageSection eyebrow="Boards" title="Pick a room.">
                <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
                    {boards.map((b) => (
                        <Link
                            key={b.name}
                            href={`/webchat?channel=${b.channel}`}
                            className="nc-card nc-card-hover flex flex-col p-[26px]"
                        >
                            <span className="flex items-center justify-between gap-[10px]">
                                <span className="nc-label">#{b.channel}</span>
                                <span className="font-mono text-[12px] text-[var(--text-secondary)]">{b.threads}</span>
                            </span>
                            <span className="mt-[14px] font-serif text-[22px] leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
                                {b.name}
                            </span>
                            <span className="mt-[10px] text-[14.5px] leading-[24px] text-[var(--text-secondary)]">
                                {b.desc}
                            </span>
                            <span className="nc-link mt-auto pt-[18px] text-[14px] font-medium">
                                Open board →
                            </span>
                        </Link>
                    ))}
                </div>
            </PageSection>

            <PageCta
                eyebrow="Classic forums · X account"
                title="Prefer the classic boards?"
                lede="Our X account portal and classic community boards live alongside the network; everything is reachable from the account menu. Or just say hi in #NationCHAT."
                primaryHref="/account"
                primaryLabel="X account"
                secondaryHref="/webchat"
                secondaryLabel="Open webchat"
            />
        </>
    );
}
