import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'IRC Abbreviations / IRC Lingo',
    description: 'Common abbreviations and lingo used on IRC - afk, brb, lol, btw, gtg, l8r and many more, translated into plain English.',
    path: '/help/irc-abbreviations',
});

const abbreviations = [
    ['afk', 'away from the keyboard'],
    ['asap', 'as soon as possible'],
    ['np', 'no problem'],
    ['bbl', 'be back later'],
    ['bbiab', 'be back in a bit'],
    ['roflmao', 'rolling on floor laughing my arse off'],
    ['bbs', 'be back shortly'],
    ['btw', 'by the way'],
    ['wb', 'welcome back'],
    ['brb', 'be right back'],
    ['cya', 'see ya'],
    ['cu', 'see you'],
    ['ic', 'i see'],
    ['lol', 'laughing out loud'],
    ['gtg or g2g', 'got to go'],
    ['ltns', 'long time no see'],
    ['ppl', 'people'],
    ['k', 'short for "OK"'],
    ['l8r', 'later'],
    ['re', 'hi or hello'],
    ['nvm', 'never mind'],
    ['motd', 'message of the day'],
    ['rofl', 'rolling on floor laughing'],
    ['stfu', 'shut the f**k up'],
    ['omg', 'oh my God!'],
    ['omfg', 'oh my f**king God!'],
    ['idk', "I don't know"],
    ['tbh', 'to be honest'],
    ['thx or 10x', 'thanks'],
    ['pm', 'private message'],
    ['wtf', 'what the f**k'],
    ['w8', 'wait'],
    ['rip', 'rest in peace'],
    ['asl', 'age/sex/location'],
    ['dnd', 'do not disturb'],
    ['sup', "what's up"],
    ['atm', 'at the moment'],
    ['gr8', 'great!'],
    ['tc', 'take care'],
    ['m/f', 'male or female'],
    ['pls or plz', 'please'],
    ['wth', 'what the hell'],
    ['xoxo', 'hugs and kisses'],
    ['zzz', 'tired or bored'],
    ['gf', 'girlfriend'],
    ['cuz', 'because'],
    ['hf', 'have fun'],
    ['yw', "you're welcome"],
];

export default function AbbreviationsPage() {
    return (
        <main>
            <PageHero
                eyebrow="Speak the language"
                title="IRC abbreviations."
                lede="IRC can seem like a cryptic world if you cannot speak the language. Here are the abbreviations chatters actually use (especially on IRC) translated into plain English."
                meta={[
                    { label: 'Terms', value: `${abbreviations.length}` },
                    { label: 'Dialect', value: 'IRC' },
                    { label: 'Support', value: '#help' },
                ]}
            />

            <PageSection
                eyebrow="Glossary"
                title="The lingo, translated."
                lede="Short, quick, and mostly typed in a hurry. Nobody expects you to know them on day one."
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[10px]">
                    {abbreviations.map(([abbr, meaning]) => (
                        <div key={abbr} className="nc-card px-[16px] py-[13px]">
                            <div className="font-mono text-[12.5px] leading-[18px] text-[var(--forest)] dark:text-[#7fd0a8]">
                                {abbr}
                            </div>
                            <p className="mt-[3px] text-[13px] leading-[20px] text-[var(--text-secondary)]">{meaning}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-[28px]">
                    <Note>
                        Still confused by a term? Ask in <span className="font-mono text-[var(--ink)]">#help</span>,
                        the Help Team is always happy to translate.
                    </Note>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Help Team · #help"
                title="Learn by asking."
                lede="The fastest way to pick up the lingo is to spend an evening in #NationCHAT. Ask anything. Someone will explain."
                primaryHref="/webchat?channel=nationchat"
                primaryLabel="Join #NationCHAT"
                secondaryHref="/help"
                secondaryLabel="All help topics"
            />
        </main>
    );
}