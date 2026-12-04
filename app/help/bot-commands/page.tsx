import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Bot Commands',
    description: 'Commands for the NationCHAT channel bots - weather, horoscope, YouTube search, translate, radio and VIP features.',
    path: '/help/bot-commands',
});

const botFeatures = [
    {
        icon: 'fa-cloud-sun',
        accent: '#06b6d4',
        title: 'Weather',
        activate: '.set +weather',
        commands: [
            { cmd: '.w City/Country', desc: 'Get the current weather for a city or country.', example: '.w paris, fr' },
        ],
        result: (
            <p className="text-xs text-[var(--text-secondary)] italic">
                Weather request || Paris, France || Local Time: 2:39 PM (May 20, 2016) || Updated: 9 minutes ago || Conditions: cld
                Temperature: -7.8 C (18 F) || Feels-like: -7.8 C (18 F) || High/Low: 20/12.2 C (68/54 F) || Humidity: 77% || Wind: WSW at 17 KPH (10 MPH)
            </p>
        ),
    },
    {
        icon: 'fa-star',
        accent: '#a855f7',
        title: 'Horoscope',
        activate: '.set +horoscope',
        commands: [
            { cmd: '.horoscope sign', desc: 'Get the daily horoscope for a zodiac sign.', example: '.horoscope libra' },
            { cmd: '.sign', desc: 'Shortcut to get your horoscope.', example: '.libra' },
        ],
        lines: ['Zodiac signs: capricorn aquarius pisces aries taurus gemini cancer leo virgo libra scorpio sagittarius', 'Chinese signs: rat ox tiger rabbit dragon snake horse goat ram sheep monkey rooster dog pig'],
        result: (
            <p className="text-xs text-[var(--text-secondary)] italic">
                .horoscope libra - "Libra: You're feeling the urge to really think things through and figure out what comes next through conversation with friends or family members."
            </p>
        ),
    },
    {
        icon: 'fa-youtube',
        accent: '#ef4444',
        title: 'YouTube Search',
        activate: '.set +youtube',
        commands: [
            { cmd: '.yt keyword(s)', desc: 'Search YouTube from the channel.', example: '.yt blank space' },
        ],
        result: (
            <p className="text-xs text-[var(--text-secondary)] italic">
                YouTube Search Title: Taylor Swift - Blank Space | Link: http://www.youtube.com/watch?v=e-ORhEE9VVg
            </p>
        ),
    },
    {
        icon: 'fa-circle-info',
        accent: '#facc15',
        title: 'YouTube Link Info',
        activate: '.set +youtube',
        commands: [],
        lines: ['Paste a YouTube link in the channel and the bot replies with the video title and stats.'],
        result: (
            <p className="text-xs text-[var(--text-secondary)] italic">
                "Taylor Swift - Blank Space" (Uploaded by "TaylorSwiftVEVO") | Views: 298,619,717 | Like: 5.464.145 | DISLIKE: 422.482
            </p>
        ),
    },
    {
        icon: 'fa-language',
        accent: '#22c55e',
        title: 'Translate',
        activate: '.set +AutoTranslator',
        commands: [
            { cmd: '!translate EN-FR <text>', desc: 'Translate a phrase between languages.', example: '!translate EN-FR What are you doing right now?' },
        ],
        result: (
            <p className="text-xs text-[var(--text-secondary)] italic">
                [English-&gt;French] Que faites-vous maintenant?
            </p>
        ),
    },
    {
        icon: 'fa-tower-broadcast',
        accent: '#ec4899',
        title: 'Radio',
        activate: '.set +radio',
        commands: [],
        lines: ['The bot posts automatic icecast script messages when a radio stream is playing in the channel.'],
        result: (
            <p className="text-xs text-[var(--text-secondary)] italic">
                &lt;TNT-RADIO&gt; NOW PLAYING: Dj Emmy - Summer Commercial Promo Mix July 2014 / TNT Radio - CUZ WE'RE TNT! ...
                &lt;TNT-RADIO&gt; changes topic to 'CUZ WE\'RE TNT - www.TNTradio.ro now online @ http://live.tntradio.ro:9998/listen.pls with DJ Geanina'
            </p>
        ),
    },
];

export default function BotCommandsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Channel bots"
                title="Bot commands."
                lede="Useful features available from the NationCHAT channel bots, weather, horoscopes, YouTube, translation, radio and VIP welcomes. All commands begin with a period."
                meta={[
                    { label: 'Features', value: `${botFeatures.length + 1}` },
                    { label: 'Prefix', value: '.' },
                    { label: 'Support', value: '#bots' },
                ]}
            />

            <PageSection
                eyebrow="Reference"
                title="What the bots can do."
                lede="Activate a feature in your channel, then type the command. Each card shows the real reply you should expect."
            >
                <div className="space-y-[14px]">
                    {botFeatures.map((f) => (
                        <div key={f.title} className="nc-card p-[24px] md:p-[28px]">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-[16px] gap-y-[8px]">
                                <h2 className="font-serif font-semibold text-[22px] leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                                    {f.title}
                                </h2>
                                <span className="nc-badge">Activate {f.activate}</span>
                            </div>

                            {f.commands.length > 0 && (
                                <div className="mt-[16px] divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
                                    {f.commands.map((c) => (
                                        <div
                                            key={c.cmd}
                                            className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-x-[24px] gap-y-[4px] py-[12px]"
                                        >
                                            <code className="font-mono text-[12.5px] leading-[20px] text-[var(--forest)] dark:text-[#7fd0a8]">
                                                {c.cmd}
                                            </code>
                                            <div>
                                                <p className="text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{c.desc}</p>
                                                {c.example && (
                                                    <p className="mt-[3px] font-mono text-[11.5px] leading-[18px] text-[var(--text-secondary)]">
                                                        example: {c.example}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {f.lines && (
                                <div className="mt-[14px] space-y-[5px]">
                                    {f.lines.map((l, i) => (
                                        <p key={i} className="text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{l}</p>
                                    ))}
                                </div>
                            )}

                            {f.result && (
                                <div className="mt-[16px]">
                                    <span className="nc-label">Example result</span>
                                    <div className="nc-result mt-[8px]">{f.result}</div>
                                </div>
                            )}
                        </div>
                    ))}

                    <div className="nc-card p-[24px] md:p-[28px]">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-[16px] gap-y-[8px]">
                            <h2 className="font-serif font-semibold text-[22px] leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                                VIP
                            </h2>
                            <span className="nc-badge">4 commands</span>
                        </div>
                        <div className="mt-[16px] divide-y divide-[var(--border-color)] border-y border-[var(--border-color)]">
                            {vipCommands.map((c) => (
                                <div
                                    key={c.cmd}
                                    className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-x-[24px] gap-y-[4px] py-[12px]"
                                >
                                    <code className="font-mono text-[12.5px] leading-[20px] text-[var(--forest)] dark:text-[#7fd0a8]">
                                        {c.cmd}
                                    </code>
                                    <p className="text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{c.desc}</p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-[14px] text-[13px] leading-[22px] text-[var(--text-secondary)]">
                            When the VIP joins the channel, the bot says:{' '}
                            <span className="font-mono text-[12px] text-[var(--ink)]">VIP -&gt; nickname joined #channel -&gt; Welcome!</span>
                        </p>
                    </div>
                </div>

                <div className="mt-[28px]">
                    <Note>
                        Not all commands are listed here. For bot support, join{' '}
                        <span className="font-mono text-[var(--ink)]">#bots</span> on the network.
                    </Note>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Channel bots"
                title="Want these features in your channel?"
                lede="Activate one with a .set command, or ask in #bots and someone will walk you through it."
                primaryHref="/webchat?channel=bots"
                primaryLabel="Join #bots"
                secondaryHref="/help"
                secondaryLabel="All help topics"
            />
        </main>
    );
}

const vipCommands = [
    { cmd: '.vip on/off', desc: 'Enable or disable the VIP welcome feature on your channel.' },
    { cmd: '.addvip nickname', desc: 'Add a nickname to the VIP list.' },
    { cmd: '.listvip', desc: 'Show the current list of VIPs.' },
    { cmd: '.remvip number', desc: 'Remove a VIP from the list (get the number from the list).' },
];