import Link from 'next/link';
import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import Note from '../../components/Note';
import PageCta from '../../components/PageCta';

export const metadata = buildMetadata({
    title: 'Vhost Request',
    description: 'Request a free custom vHost on NationCHAT. Rules, examples and how to request a virtual host to hide your real ISP host.',
    path: '/request/vhost',
});

const rules = [
    'Must contain at least two dots (.) characters.',
    'Must be all in lower-case.',
    'Do not use special symbols e.g. "%", "&", "$", "#", etc.',
    'Must not be an IP or look like an IP e.g. 127.0.0.1, etc.',
    'Must not refer to other networks / spamming.',
    'Must not mimic any government organizations (*.gov, FVI, *.gc.ca, etc.) or any private organizations which have government affiliations.',
    'Must not contain bad, racist or forbidden words e.g. "ircop", "admin", "network", "nationchat", etc.',
    'Do not use vHosts to ban evade. Ban evasion will result in a network ban.',
];

const offenses = [
    { offense: '1st offense', duration: '1 month' },
    { offense: '2nd offense', duration: '6 months' },
    { offense: '3rd offense', duration: '1 year' },
];

export default function VhostRequestPage() {
    return (
        <>
            <PageHero
                eyebrow="Request desk · vhost"
                title="Custom vhost."
                lede="NationCHAT offers free custom vHosts to every user on the network. Replace your hostmask with something more creative and hide your real ISP host."
                meta={[
                    { label: 'Cost', value: 'Free' },
                    { label: 'Username age', value: '3 days' },
                    { label: 'Command', value: '/msg V request' },
                ]}
            />

            <PageSection eyebrow="The basics" title="What is a vhost?">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
                    <div className="nc-card p-[26px] md:p-[32px] lg:col-span-7">
                        <div className="nc-prose">
                            <p>
                                A host is the part that comes after the @ when you join a channel on IRC. A vHost (aka
                                virtual host) is a feature on NationCHAT that lets users replace their hostmask with a
                                custom host, something a little more creative, hiding their real ISP host.
                            </p>
                            <p>
                                Custom vhosts are free for every user, are reviewed by the vhost team, and stay with
                                your registered username.
                            </p>
                        </div>
                    </div>
                    <div className="nc-card p-[26px] md:p-[30px] lg:col-span-5">
                        <span className="eyebrow">Standard vhost</span>
                        <h3 className="mt-[12px] font-serif text-[21px] leading-[1.2] text-[var(--ink)]">
                            Don&apos;t I already have one?
                        </h3>
                        <p className="mt-[10px] text-[13.5px] leading-[23px] text-[var(--text-secondary)]">
                            By default you can hide your real host with a standard vhost, which everyone who owns a
                            registered username gets. This page is for a custom one.
                        </p>
                        <div className="mt-[14px] rounded-[10px] border border-[var(--border-color)] bg-[var(--forest-ink)] p-[13px] font-mono text-[12.5px] text-[#dcebe1]">
                            /mode your_nickname +x
                        </div>
                        <div className="mt-[14px] rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[13px] font-mono text-[12.5px] text-[var(--text-secondary)]">
                            your_username.users.nationchat.org
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageSection eyebrow="Rules" title="Eight things it must satisfy." tone="alt">
                <div className="nc-card overflow-hidden">
                    <div className="grid grid-cols-1 gap-px bg-[var(--border-color)] md:grid-cols-2">
                        {rules.map((r, i) => (
                            <div key={i} className="flex items-start gap-[14px] bg-[var(--card-bg)] p-[20px]">
                                <span className="nc-label shrink-0 pt-[3px]">{String(i + 1).padStart(2, '0')}</span>
                                <span className="text-[14px] leading-[23px] text-[var(--text-secondary)]">{r}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </PageSection>

            <PageSection eyebrow="Before you ask" title="How it works.">
                <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
                    <div className="nc-card flex flex-col p-[26px] md:p-[30px]">
                        <span className="eyebrow">The request</span>
                        <h3 className="mt-[12px] font-serif text-[22px] leading-[1.2] text-[var(--ink)]">
                            How to request a custom vhost
                        </h3>
                        <p className="mt-[10px] text-[14.5px] leading-[25px] text-[var(--text-secondary)]">
                            If your custom vHost meets all the rules, first you must have a{' '}
                            <a href="https://services.nationchat.org/live/" className="nc-link" target="_blank" rel="noreferrer">
                                registered username
                            </a>{' '}
                            for at least 3 days. Once that is done, connect to the NationCHAT IRC network and use{' '}
                            <code className="font-mono text-[13px]">/msg V request</code>, then follow the instructions.
                        </p>
                        <div className="mt-[18px] rounded-[10px] border border-[var(--border-color)] bg-[var(--forest-ink)] p-[14px] font-mono text-[12.5px] text-[#dcebe1]">
                            /msg V request
                        </div>
                        <div className="mt-auto flex flex-wrap items-center gap-[18px] border-t border-[var(--border-color)] pt-[16px] text-[13px]">
                            <Link href="/webchat?channel=help" className="nc-link font-medium">
                                Ask in #help →
                            </Link>
                            <Link href="/teams/vhost-team" className="nc-link font-medium">
                                Meet the vhost team →
                            </Link>
                        </div>
                    </div>

                    <div className="nc-card p-[26px] md:p-[30px]">
                        <span className="eyebrow">Example</span>
                        <h3 className="mt-[12px] font-serif text-[22px] leading-[1.2] text-[var(--ink)]">
                            What changes on your hostmask
                        </h3>
                        <div className="mt-[14px] space-y-[10px]">
                            <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[13px]">
                                <span className="nc-label">Usual hostmask</span>
                                <p className="mt-[5px] break-all font-mono text-[12.5px] text-[var(--text-secondary)]">
                                    dude@10-14-100-255.residential.rdsnet.net
                                </p>
                            </div>
                            <div className="rounded-[10px] border border-[#335a47] bg-[var(--forest-ink)] p-[13px]">
                                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8fd0b4]">vhost hostmask</span>
                                <p className="mt-[5px] break-all font-mono text-[12.5px] text-[#eef6f0]">dude@cool.vhost.bro</p>
                            </div>
                        </div>
                    </div>
                </div>
            </PageSection>

            <PageSection eyebrow="Removals" title="My vhost is gone?" tone="alt">
                <div className="max-w-[900px]">
                    <p className="max-w-[760px] text-[15px] leading-[26px] text-[var(--text-secondary)]">
                        There are various reasons for removal, including abuse, disciplinary action, violation of vHost
                        rules and &ldquo;housekeeping&rdquo;. Nick groups containing multiple vHosts may also be randomly
                        merged into one host. Offense durations are:
                    </p>
                    <div className="mt-[22px] grid grid-cols-1 gap-[12px] sm:grid-cols-3">
                        {offenses.map((o) => (
                            <div key={o.offense} className="nc-card p-[20px]">
                                <span className="nc-label">{o.offense}</span>
                                <p className="mt-[8px] font-serif text-[26px] leading-none text-[var(--ink)]">{o.duration}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-[22px] max-w-[820px]">
                        <Note>
                            Any user wishing to appeal their ban can do so through the support ticket system or by
                            speaking to a Network Administrator. Report vHost abuse to{' '}
                            <Link href="/webchat?channel=help" className="nc-link">
                                #help
                            </Link>{' '}
                            or{' '}
                            <a href="mailto:help@nationchat.org" className="nc-link">
                                help@nationchat.org
                            </a>{' '}
                            with all essential evidence.
                        </Note>
                    </div>
                </div>
            </PageSection>

            <PageCta
                eyebrow="vhost team"
                title="Ready to pick a name?"
                lede="Register your username, wait three days, then ask in #help or send /msg V request. The vhost team does it for free, and for you."
                primaryHref="/webchat"
                primaryLabel="Open webchat"
                secondaryHref="/teams/vhost-team"
                secondaryLabel="Meet the team"
            />
        </>
    );
}
