import { buildMetadata } from '../lib/seo';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import PageSection from '../components/PageSection';
import Note from '../components/Note';
import PageCta from '../components/PageCta';

export const metadata = buildMetadata({
    title: 'DNS Block Listing (DNSBL)',
    description: 'How the NationCHAT DNSBL check works, why we use it, and what to do if you find yourself listed on DroneBL.',
    path: '/dns-block-listing-dnsbl',
});

const steps = [
    {
        text: (
            <>
                You can whitelist yourself using the{' '}
                <a href="http://dronebl.org/lookup" className="nc-link">
                    DNSBL removal form
                </a>
                .
            </>
        ),
    },
    {
        text: (
            <>
                You could alternately complain to your Internet service provider and inform them of the problem. We
                realise you may be stuck with a provider who, due to lazy business practices, cannot be removed from an
                RBL, but you should complain anyway, maybe some day they will &quot;get it&quot;.
            </>
        ),
    },
    {
        text: (
            <>
                If the above doesn&apos;t work for you, email{' '}
                <a href="mailto:help@nationchat.org" className="nc-link">
                    help@nationchat.org
                </a>{' '}
                or use the{' '}
                <Link href="/contact" className="nc-link">
                    contact page
                </Link>
                {'. Please include a copy of the message you see when trying to connect, your IP address, your email address and a detailed description of the problem.'}
            </>
        ),
    },
];

export default function DnsblPage() {
    return (
        <>
            <PageHero
                eyebrow="Network protection"
                title="DNS block listing (DNSBL)."
                lede="How we keep spam, flooding and ban-evasion off the network, and what to do if you find yourself listed."
                meta={[
                    { label: 'Provider', value: 'DroneBL' },
                    { label: 'Check', value: 'On connect' },
                    { label: 'Removal', value: 'Self-serve' },
                ]}
            />

            <PageSection eyebrow="The basics" title="Why the check exists.">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
                    <div className="nc-card p-[26px] md:p-[30px]">
                        <span className="eyebrow">What is it?</span>
                        <h3 className="mt-[12px] font-serif text-[21px] leading-[1.25] text-[var(--ink)]">
                            A list of abusable machines
                        </h3>
                        <div className="nc-prose mt-[10px]">
                            <p>
                                There are a lot of viruses, trojans and mis-configured computers on the Internet these
                                days. Attackers use them to attack NationCHAT services, spam, flood or evade bans.
                            </p>
                            <p>
                                Because of this, NationCHAT implements the{' '}
                                <a href="http://dronebl.org/">DNSBL service</a> (DroneBL), which checks your connection in
                                case you are using a misconfigured or open <em>Wingate, Socks or proxy</em> server.
                                Don&apos;t consider this an attack on your system, but a necessary measure to prevent
                                abuse over you or any of our guests and services.
                            </p>
                        </div>
                    </div>
                    <div className="nc-card p-[26px] md:p-[30px]">
                        <span className="eyebrow">How it works</span>
                        <h3 className="mt-[12px] font-serif text-[21px] leading-[1.25] text-[var(--ink)]">
                            Every connection is checked
                        </h3>
                        <div className="nc-prose mt-[10px]">
                            <p>
                                Every person connecting to the NationCHAT network is checked against this list of
                                abusable machines. These lists are maintained by different groups to help stop spam,
                                phishing attacks and IRC abuse.
                            </p>
                            <p>
                                They have various mechanisms for finding and reporting hosts which have insecure proxies,
                                trojan horses, or are otherwise allowing abuse.
                            </p>
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageSection eyebrow="If you are listed" title="It probably wasn't you." tone="alt">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
                    <div className="max-w-[680px] lg:col-span-6">
                        <div className="nc-prose">
                            <p>
                                It probably wasn&apos;t you. It was probably someone at your Internet address before
                                you. For many people, addresses are dynamically allocated every time they connect, so
                                sometimes listings are wrong and out of date.
                            </p>
                            <p>
                                Most RBLs allow you or your ISP to request a retest and removal from their list. The use
                                of these lists has drastically decreased the ability of miscreants to spam and flood on
                                NationCHAT; however, some people with dynamic IP addresses will get frequent false
                                positives as spammers use their IP before them.
                            </p>
                            <p>
                                If your host is listed in DroneBL, don&apos;t fear. You can still get on NationCHAT by
                                following these directions:
                            </p>
                        </div>
                    </div>
                    <div className="nc-card overflow-hidden lg:col-span-6">
                        <div className="divide-y divide-[var(--border-color)]">
                            {steps.map((s, i) => (
                                <div key={i} className="flex items-start gap-[16px] px-[22px] py-[18px]">
                                    <span className="nc-label shrink-0 pt-[3px]">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="text-[14px] leading-[23px] text-[var(--text-secondary)]">{s.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="mt-[28px] max-w-[820px]">
                    <Note>
                        We apologise for the inconvenience. The trade-off of less spam and abuse makes it worth while,
                        and we will make every effort to allow legitimate users access. If the steps above don&apos;t
                        work, tell us why and we will find a solution.
                    </Note>
                </div>
            </PageSection>

            <PageSection eyebrow="Fine print" title="Other details.">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
                    <div className="nc-card p-[26px] md:p-[30px] lg:col-span-7">
                        <span className="eyebrow">Acceptable use</span>
                        <div className="nc-prose mt-[12px]">
                            <p>
                                By connecting to <strong>any</strong> NationCHAT server, you are supposed to know, accept
                                and want to comply with the{' '}
                                <Link href="/network-policy">NationCHAT Acceptable Use Policy (AUP)</Link>, which is
                                simply the rules for the use of the network services.
                            </p>
                            <p>Enjoy NationCHAT!</p>
                            <p>Kind regards,<br />the NationCHAT team</p>
                        </div>
                    </div>
                    <div className="nc-card p-[26px] md:p-[30px] lg:col-span-5">
                        <span className="eyebrow">Reach us</span>
                        <dl className="mt-[16px] divide-y divide-[var(--border-color)]">
                            {[
                                ['Email', 'help@nationchat.org', 'mailto:help@nationchat.org'],
                                ['Services', 'services.nationchat.org', 'http://services.nationchat.org'],
                                ['Website', 'www.nationchat.org', 'https://www.nationchat.org'],
                            ].map(([label, value, href]) => (
                                <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-[12px] gap-y-[4px] py-[12px]">
                                    <dt className="nc-label">{label}</dt>
                                    <dd>
                                        <a href={href} className="nc-link font-mono text-[12.5px]">
                                            {value}
                                        </a>
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-[14px] text-[12.5px] leading-[21px] text-[var(--text-secondary)]">
                            Email us with any suggestions or comments. We read everything.
                        </p>
                    </div>
                </div>
            </PageSection>

            <PageCta
                eyebrow="DNSBL · support"
                title="Still locked out?"
                lede="Send us the exact connect message and your IP address. We will check the listing and help you get back on."
                primaryHref="/contact"
                primaryLabel="Contact us"
                secondaryHref="/webchat?channel=help"
                secondaryLabel="Ask in #help"
            />
        </>
    );
}
