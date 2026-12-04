import Link from 'next/link';
import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';
import PageCta from '../../components/PageCta';

export const metadata = buildMetadata({
    title: 'Bots Request',
    description: 'Request a free eggdrop BOT for your channel on NationCHAT. Bot service rules, how to request, and available bot purposes.',
    path: '/request/bots',
});

const botRules = [
    'Only the founder of the channel can make the request.',
    'The BOTs are available only for channels registered with X.',
    'Multiple requests will not be taken into account.',
    'It requires an average of 5 users within the channel.',
    'The BOTs need to be added to X and opped at all times.',
    'The channel must have a lifetime of at least one month (from the date of registration).',
    'There must be no other BOTs with the same functions within the channel for which the request is made.',
    'The applicant undertakes to accept any protections inserted inside the bot by Bots Team Masters.',
    'The Bots Team Masters have the power to remove the bot from the channel if one of the aforementioned requests failed, in case of abuse of the bots themselves or for any other administrative reason.',
];

const purposes = [
    { name: 'Protection', desc: 'General channel protection with a language module, protections (antipub, antinotice etc.), modules (badchan, badword, topwords, limit, seen, antidle etc.) and lots of commands to control your channel and your eggdrop.' },
    { name: 'News', desc: 'Constantly updated every 15 minutes, this bot prints the news published by the most important information websites.' },
    { name: 'Statistics (stats)', desc: 'This bot has no public commands. Its job is purely to generate statistics for each channel: daily traffic, most active chatters, topic changes and much more, published on a specified website.' },
    { name: 'Trivia', desc: 'Test your knowledge directly in the chat, with a ranking across the channel.' },
    { name: 'UNO', desc: 'Classic card game of matching colors and numbers, with action cards and wild cards for game-changing fun.' },
    { name: 'Quote', desc: 'A collector of quotations. Store all the "crap" said in the channel, to laugh over at all times.' },
    { name: 'Horoscope', desc: 'Displays your daily horoscopes.' },
    { name: 'Radio', desc: 'For radio stations that have IRC channels, manage streams, channels, DJs and custom text messages.' },
    { name: 'Translate', desc: 'Translates every text between 63 different languages.' },
    { name: 'Weather', desc: 'Gets weather information for any city in the world, actual weather and forecast.' },
    { name: 'YouTube', desc: 'When someone posts a YouTube link in channel, the bot displays information such as the video title, views and likes.' },
];

export default function BotsRequestPage() {
    return (
        <>
            <PageHero
                eyebrow="Request desk · bots"
                title="Bot request."
                lede="NationCHAT offers free BOTs (and support for them) so channels can have protection, games and utilities even if the founders cannot run their own."
                meta={[
                    { label: 'Purposes', value: '11' },
                    { label: 'Cost', value: 'Free' },
                    { label: 'Channel', value: '#bots' },
                ]}
            />

            <PageSection eyebrow="The basics" title="What we actually run.">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
                    <div className="nc-card p-[26px] md:p-[30px]">
                        <span className="eyebrow">Bots</span>
                        <h3 className="mt-[12px] font-serif text-[22px] leading-[1.2] text-[var(--ink)]">What is a bot?</h3>
                        <p className="mt-[10px] text-[14.5px] leading-[26px] text-[var(--text-secondary)]">
                            An IRC bot is a program that sits in an IRC channel around the clock, keeping it open 24
                            hours a day. It looks like a normal user, but is usually idle until called upon to perform a
                            function. A bot can contribute greatly to the stability of a channel by protecting it from
                            takeovers and abusers, keeping the op list and giving ops to those users when they join. It
                            can also log channel events, provide frequently requested information, host trivia games and
                            more.
                        </p>
                    </div>
                    <div className="nc-card p-[26px] md:p-[30px]">
                        <span className="eyebrow">Eggdrop</span>
                        <h3 className="mt-[12px] font-serif text-[22px] leading-[1.2] text-[var(--ink)]">What is an eggdrop?</h3>
                        <p className="mt-[10px] text-[14.5px] leading-[26px] text-[var(--text-secondary)]">
                            Eggdrop is the most advanced, most popular, and best supported IRC bot. It provides a
                            staggering array of options for channel management, and can be expanded further with
                            scripts and modules. The code is free to download and use: multiple channels, a flexible
                            userfile structure, DCC chat, multi-language support and a large ecosystem of add-ons.
                        </p>
                    </div>
                </div>
            </PageSection>

            <PageSection eyebrow="Rules" title="Before you ask." tone="alt">
                <div className="nc-card overflow-hidden">
                    <div className="divide-y divide-[var(--border-color)]">
                        {botRules.map((r, i) => (
                            <div key={i} className="flex items-start gap-[18px] px-[22px] py-[15px]">
                                <span className="nc-label shrink-0 pt-[3px]">{String(i + 1).padStart(2, '0')}</span>
                                <span className="text-[14px] leading-[23px] text-[var(--text-secondary)]">{r}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-[26px] max-w-[760px]">
                    <Note>
                        Those BOTs are not a replacement for X, the Channel Service Bot.
                    </Note>
                </div>
            </PageSection>

            <PageSection eyebrow="The request" title="Ask for one.">
                <div className="nc-card max-w-[860px] p-[26px] md:p-[30px]">
                    <p className="text-[14.5px] leading-[26px] text-[var(--text-secondary)]">
                        To request a bot, join{' '}
                        <Link href="/webchat?channel=bots" className="nc-link">
                            #bots
                        </Link>{' '}
                        from the NationCHAT IRC network and use{' '}
                        <code className="font-mono text-[13px]">!request</code> for bot requests and{' '}
                        <code className="font-mono text-[13px]">!bots</code> for a list of available bots. The Bots Team
                        Masters can also be contacted in #bots for reports, problems, notes or suggestions. More help is
                        in the{' '}
                        <Link href="/help/bot-commands" className="nc-link">
                            bot commands reference
                        </Link>
                        .
                    </p>
                    <div className="mt-[18px] grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                        <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--forest-ink)] p-[14px] font-mono text-[12.5px] text-[#dcebe1]">
                            !request
                        </div>
                        <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--forest-ink)] p-[14px] font-mono text-[12.5px] text-[#dcebe1]">
                            !bots
                        </div>
                    </div>
                </div>

                <div className="mt-[46px]">
                    <h3 className="font-serif text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
                        What a bot can do.
                    </h3>
                    <div className="mt-[20px] grid grid-cols-1 gap-[14px] md:grid-cols-2 xl:grid-cols-3">
                        {purposes.map((p) => (
                            <div key={p.name} className="nc-card p-[22px]">
                                <h4 className="font-serif text-[19px] leading-[1.25] text-[var(--ink)]">{p.name}</h4>
                                <p className="mt-[7px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-[32px] max-w-[760px]">
                    <Note>
                        Please be patient and respect the{' '}
                        <Link href="/teams/bots-team" className="nc-link">
                            Bots Team Masters
                        </Link>{' '}
                        for their work. They do it for free, and for you.
                    </Note>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Bots team · #bots"
                title="Need a bot in your channel?"
                lede="Register the channel with X, keep it active, and ask in #bots. The team will match a bot to what the channel actually needs."
                primaryHref="/webchat?channel=bots"
                primaryLabel="Join #bots"
                secondaryHref="/teams/bots-team"
                secondaryLabel="Meet the team"
            />
        </>
    );
}
