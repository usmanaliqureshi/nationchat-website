import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import PageCta from '../components/PageCta';
import Note from '../components/Note';

export const metadata = buildMetadata({
    title: 'NationCHAT Channel',
    description: 'Everyone is welcome in #NationCHAT - the main chat channel of the network. Read the channel rules, bring your friends, fun is everything.',
    path: '/nationchat-channel',
});

const rules: { title: string; body: string }[] = [
    {
        title: 'English speaking channel',
        body: '#NationCHAT is an English speaking channel. You may use whatever language you want in private messages, but use only English in the main channel so that everyone can understand you.',
    },
    {
        title: 'All ages welcome',
        body: '#NationCHAT welcomes users of all ages. Use restraint regarding "adult" subjects and assume that children may be reading what you type. Excessively sexual behavior, nicks, idents, hosts and usernames will not be tolerated.',
    },
    {
        title: 'Protect your privacy',
        body: 'We advise you NOT to share personal information, as this is the internet after all, and there are some dangerous people out there.',
    },
    {
        title: 'Do NOT',
        body: 'Use foul or obscene language. Harass or insult other users, including racial slurs. Fight with or flame other users. Troll, including provocative references to politics or religion, insulting remarks about gender, race, ethnicity, nationality or any other conduct intended to annoy or disrupt the channel and its users. Flood, including join/part floods, text floods, notice floods, repeated text, etc. Co-channel with sexually oriented channels, channels promoting repugnant activities, or channels known to harbor flooders and spammers. Spam, including posting URLs, channel ads/invites or promotions/solicitations. SHOUT (typing in all CAPS). Use bold text, colors, underlines or other control-codes in an excessively nervous manner. Badger users with lame requests like "facebook", "whatsapp", "phone number", "any girls", "asl", "cam to cam", etc. Post automated "now playing" playlist messages or repeated away messages. Park bot(s) or clones/drones in the channel without prior permission from the Operators (@).',
    },
    {
        title: 'Occasional URLs',
        body: 'You may post occasional URLs (e.g. YouTube). Regardless of user status, excessive or inappropriate postings will NOT be tolerated.',
    },
    {
        title: 'Scripts',
        body: 'If you use a script, you are responsible for knowing what your script does and how to turn off features that violate any of our rules, including automated /quit and /part messages. Problem scripts may be banned entirely.',
    },
    {
        title: 'Ban evasion',
        body: 'Ban evasion will result in time being added to the existing ban and could lead to a permanent ban.',
    },
    {
        title: 'Reporting abuse',
        body: 'Report abuse or spam received in private message to an Operator (@), but be aware that Operators generally can\'t police private messages - use /ignore to block unwanted chats (ask an Operator for assistance with this command if needed).',
    },
    {
        title: 'Child safety',
        body: 'As an official IRC network, youth protection is very important to us. Regardless of the time, statements which are generally classified as questionable (sexist or violent statements, violations of the Equal Treatment Act, statements that glorify legal and illegal drugs) are not allowed.',
    },
    {
        title: 'Follow the operators',
        body: 'Follow the directions of channel Operators (@) without argument or whining. If you need clarification regarding a ban or other Operator action, ask about it in a polite and respectful private message. If you are not satisfied or believe that an Operator (@) is abusing his or her position, please email a complaint to help@nationchat.org. Incoherent rants will NOT be taken seriously, so please stick to the facts and make sure to include what time (specify what time zone) the incident occurred so that we can research it using channel logs.',
    },
];

export default function NationchatChannelPage() {
    return (
        <>
            <PageHero
                eyebrow="The main channel"
                title={
                    <>
                        Everyone is welcome in{' '}
                        <span className="text-[var(--forest)]">#NationCHAT</span>.
                    </>
                }
                lede="This is the network’s main chat channel. Bring your friends, leave the drama at the door; we keep things as informal as possible, with just enough rules to keep it that way."
                meta={[
                    { label: 'Channel', value: '#NationCHAT' },
                    { label: 'Operators', value: '@' },
                    { label: 'Rules', value: '10' },
                ]}
            />

            <PageSection
                eyebrow="Channel rules"
                title="Ten rules, one vibe."
                lede="If you are friendly, tolerant and reasonable, you will get a long way without knowing the rules. For the avoidance of doubt, here they are."
            >
                <div className="nc-card overflow-hidden">
                    {rules.map((rule, index) => (
                        <article
                            key={rule.title}
                            className="grid grid-cols-1 md:grid-cols-[58px_1fr] gap-[8px] md:gap-[20px] px-[24px] md:px-[32px] py-[24px] md:py-[26px] border-b border-[var(--border-color)] last:border-0"
                        >
                            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] md:pt-[7px]">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div>
                                <h3 className="font-serif text-[20px] md:text-[21px] leading-[1.25] text-[var(--ink)]">
                                    {rule.title}
                                </h3>
                                <p className="mt-[8px] text-[15px] leading-[26px] text-[var(--text-secondary)]">
                                    {rule.body}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-[24px]">
                    <Note>
                        Operators generally can’t police private messages. Use <span className="font-mono text-[13px]">/ignore</span> to
                        block unwanted chats and report abuse to an <span className="font-mono text-[13px]">@</span> in the channel.
                    </Note>
                </div>
            </PageSection>

            <PageSection
                tone="alt"
                eyebrow="The fine print"
                title="A privilege, not a right."
                lede="We like #NationCHAT being a relaxed and friendly place to chat. The real world has enough hassles; we don’t need any more here."
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px]">
                    <div className="lg:col-span-7 nc-prose">
                        <p>
                            Access to <strong>NationCHAT Network</strong> is a privilege and <strong>NOT a right</strong>. This
                            privilege can be withdrawn from any individual at any time without giving reasons.
                        </p>
                        <p>
                            We look forward to getting to know you on the channel. Thank you for being a NationCHAT
                            user, and welcome.
                        </p>
                    </div>
                    <div className="lg:col-span-5">
                        <div className="nc-card p-[26px]">
                            <span className="nc-label">Complaints</span>
                            <p className="mt-[10px] text-[15px] leading-[26px] text-[var(--text-secondary)]">
                                If you believe an Operator is abusing their position, email the team. Include the time
                                and time zone so it can be checked against channel logs.
                            </p>
                            <a
                                href="mailto:help@nationchat.org"
                                className="mt-[16px] btn-ghost inline-flex h-[40px] items-center rounded-[9px] px-[16px] text-[14px] font-semibold"
                            >
                                help@nationchat.org
                            </a>
                        </div>
                        <div className="mt-[14px] flex items-center gap-[10px] rounded-[12px] border border-[var(--border-color)] bg-[var(--bg-main)] px-[18px] py-[14px]">
                            <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--accent)]" />
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--forest)]">
                                Be nice! (and have fun!)
                            </span>
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Main channel · #NationCHAT"
                title="Say hello in #NationCHAT."
                lede="Bring your friends. Leave the drama at the door; the channel is open."
                primaryHref="/webchat?channel=NationCHAT"
                primaryLabel="Join #NationCHAT"
                secondaryHref="/help/help-channels"
                secondaryLabel="Help channels"
            />
        </>
    );
}
