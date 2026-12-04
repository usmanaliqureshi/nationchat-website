import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';

export const metadata = buildMetadata({
    title: 'Network Policy',
    description: 'The NationCHAT Acceptable Use Policy (AUP) - spamming, gaming the system, clones, harm, and the disclaimers that apply when you use our network.',
    path: '/network-policy',
});

const rules = [
    {
        title: '1. No Spamming',
        body: 'No mass-advertising (spam) is allowed. Our services are not to be used to push any product, service, or agenda. It is a violation of this policy to use our service to gather information for such use, or to send mass messages to our users of any kind.',
    },
    {
        title: '2. No "Gaming the System"',
        body: 'We provide several mechanisms for our users to view and control their experience, such as rate limits, channels, bans, ignores, etc. You may not intentionally defeat any of these control mechanisms - e.g. by changing your host to evade a ban or ignore, or using multiple connections to flood or make a channel appear more populated than it is.',
    },
    {
        title: '3. Multiple Connections',
        body: 'Multiple connections originating from the same person (clones, bouncers, bots, etc.) are not allowed, EXCEPT:\na) To connect for legitimate use of the network from multiple devices (such as having IRC open on 2 computers)\nb) To connect for legitimate use of the network via multiple software packages (such as using both Pidgin and mIRC)\nc) A friendly bot.\nOther legitimate activity pre-approved by us.',
    },
    {
        title: '4. No Harm',
        body: 'You may not cause real harm, or make serious threats of real harm against us or other persons. This includes threats of physical violence or denial of service attack.',
    },
    {
        title: '5. Other',
        body: 'We reserve the right to bar anyone from the use of the network for any reason, and you may not use our services if you have been barred from doing so. In addition, people who have filed, or threatened to file civil legal claims against the network or its administrators, may not use our services. We may make changes to this policy at any time.',
    },
    {
        title: '6. Disclaimer',
        body: 'We do not attempt to censor our content in any way. While online, anything said is the responsibility of the sayer, NOT NationCHAT, or its operators. By using our services you agree to hold us harmless of any damages caused by your use or misuse. We make no warranties, and hold no responsibility for what takes place. If you use our services for anything important, and it goes wrong, only you are to blame.',
    },
];

const notes = [
    {
        title: 'Your responsibility',
        body: 'If you are concerned by a violation of law propagated by someone on our network, contact the authorities in the region the law is being violated; we do not police content.',
    },
    {
        title: 'Children & minors',
        body: 'If you are under the age of 13 and a resident of the United States, you must not furnish personal information to us. This may make it impossible to use some features, but those are the breaks. Due to the open nature of IRC, children can and will be exposed to inappropriate content online. It is the responsibility of the parent or guardian to discuss such issues with children, and protect them.',
    },
    {
        title: 'Connection probes',
        body: 'By initiating a connection, you agree to be poked, prodded, and probed by us to verify you are not running an open relay, proxy, trojan horse, virus, or other software we deem unacceptable. Our probes may set off alarms in your firewall. Be prepared to live with this.',
    },
];

export default function NetworkPolicyPage() {
    return (
        <main>
            <PageHero
                eyebrow="Acceptable use"
                title="Network policy."
                lede="The rules for the use of NationCHAT network services - spamming, gaming the system, clones, harm, and the disclaimers that apply when you connect."
                meta={[
                    { label: 'Rules', value: '06' },
                    { label: 'Applies to', value: 'Everyone' },
                    { label: 'Updated', value: '07.26.2016' },
                ]}
            />

            <PageSection
                eyebrow="Acceptable use"
                title="Six rules, one principle."
                lede="NationCHAT is a private service for chatters. Use it as a person, not as a weapon - everything below follows from that."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px] items-stretch">
                    {rules.map((rule, index) => (
                        <article key={rule.title} className="nc-card p-[24px] md:p-[28px] flex flex-col">
                            <div className="flex items-baseline justify-between gap-[16px]">
                                <span className="font-mono text-[10.5px] tracking-[0.12em] text-[var(--forest)]">
                                    RULE {String(index + 1).padStart(2, '0')}
                                </span>
                            </div>
                            <h3 className="mt-[12px] font-serif font-semibold text-[21px] leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
                                {rule.title.replace(/^\d+\.\s*/, '')}
                            </h3>
                            <p className="mt-[12px] text-[14.5px] leading-[25px] text-[var(--text-secondary)] whitespace-pre-line">
                                {rule.body}
                            </p>
                        </article>
                    ))}
                </div>
            </PageSection>

            <PageSection
                tone="alt"
                eyebrow="The fine print"
                title="Worth knowing before you connect."
                lede="Three notes that come with using an open IRC network."
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
                    {notes.map((note) => (
                        <article key={note.title} className="nc-card p-[24px] md:p-[26px]">
                            <h3 className="font-serif font-semibold text-[19px] leading-[1.25] text-[var(--ink)]">{note.title}</h3>
                            <p className="mt-[10px] text-[14px] leading-[24px] text-[var(--text-secondary)]">{note.body}</p>
                        </article>
                    ))}
                </div>
            </PageSection>

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[56px]">
                        <div className="lg:col-span-5">
                            <span className="eyebrow">Contact</span>
                            <h2 className="mt-[16px] font-serif font-semibold text-[30px] md:text-[36px] leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                                If you disagree.
                            </h2>
                            <p className="mt-[16px] text-[15.5px] leading-[27px] text-[var(--text-secondary)]">
                                Please disconnect from our chat network and exit this website.
                            </p>
                        </div>
                        <div className="lg:col-span-7">
                            <p className="text-[15.5px] leading-[27px] text-[var(--text-secondary)]">
                                For any complaints or any network related details, email us at{' '}
                                <a href="mailto:help@nationchat.org" className="nc-link font-medium">
                                    help@nationchat.org
                                </a>{' '}
                                or{' '}
                                <a href="mailto:pr@nationchat.org" className="nc-link font-medium">
                                    pr@nationchat.org
                                </a>
                                {"."}
                            </p>
                            <div className="mt-[24px] pt-[18px] border-t border-[var(--border-color)] flex flex-wrap items-center gap-x-[18px] gap-y-[6px]">
                                <span className="nc-label">Last updated</span>
                                <span className="font-mono text-[12px] text-[var(--text-secondary)]">07/26/2016 by Florian</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
