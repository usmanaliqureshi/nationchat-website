import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'IdleRPG',
    description: 'Play IdleRPG on NationCHAT - an idle role-playing game right inside your IRC channel.',
    path: '/idlerpg',
});

const steps = [
    { title: 'Join #IdleRPG', desc: 'Connect to the network and join the game channel.' },
    { title: 'Get help', desc: 'Type /msg IdleRPG help to learn the character commands.' },
    { title: 'Start playing', desc: 'Idle or actively quest. Climb levels, get loot, dominate the leaderboards.' },
    { title: 'Win seasons', desc: 'Seasonal crowns and prizes for the top adventurers.' },
];

export default function IdleRPGPage() {
    return (
        <>
            <PageHero
                eyebrow="Community · game"
                title="IdleRPG."
                lede="The classic IRC idle role-playing game. Create a character, go on quests, and battle friends, all without ever leaving your channel."
                meta={[
                    { label: 'Channel', value: '#IdleRPG' },
                    { label: 'Seasons', value: '04 / year' },
                    { label: 'Cost', value: 'Free' },
                ]}
            />

            <PageSection eyebrow="How to play" title="Four steps to a hero.">
                <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((s, i) => (
                        <div key={s.title} className="nc-card p-[22px]">
                            <span className="font-serif text-[22px] leading-none text-[var(--accent)]">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="mt-[14px] font-serif text-[19px] leading-[1.25] text-[var(--ink)]">{s.title}</h3>
                            <p className="mt-[7px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </PageSection>

            <PageSection eyebrow="The game" title="Your adventure starts now." tone="alt">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
                    <div className="nc-card p-[26px] md:p-[30px] lg:col-span-7">
                        <div className="nc-prose">
                            <p>
                                IdleRPG rewards patience and timing in equal measure. Your character quests on a timer,
                                gains levels while you are away, and can be challenged by other players at any moment.
                            </p>
                            <p>
                                Everything happens over IRC. There is no client to install and nothing to download,
                                just join the channel, ask the bot for help, and your first hero is on the road.
                            </p>
                        </div>
                        <div className="mt-[18px] grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                            <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--forest-ink)] p-[13px] font-mono text-[12.5px] text-[#dcebe1]">
                                /msg IdleRPG help
                            </div>
                            <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] px-[13px] py-[13px] font-mono text-[12.5px] text-[var(--text-secondary)]">
                                /join #IdleRPG
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3 lg:col-span-5">
                        {[
                            { stat: '∞', label: 'Possible characters' },
                            { stat: '4', label: 'Seasons per year' },
                            { stat: 'Live', label: 'Played in #IdleRPG' },
                        ].map((s) => (
                            <div key={s.label} className="nc-card flex flex-col justify-between p-[20px]">
                                <p className="font-serif text-[30px] leading-none text-[var(--ink)]">{s.stat}</p>
                                <p className="mt-[22px] nc-label">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </PageSection>

            <PageCta
                eyebrow="IdleRPG · #IdleRPG"
                title="Create your first hero."
                lede="Join the channel, ask the bot for help, and let the quests run while you get on with your day."
                primaryHref="/webchat?channel=IdleRPG"
                primaryLabel="Join #IdleRPG"
                secondaryHref="/help"
                secondaryLabel="Help topics"
            />
        </>
    );
}
