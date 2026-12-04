'use client';

import { useState } from 'react';
import PageHero from '../components/PageHero';
import PageCta from '../components/PageCta';
import CopyableServerText from '../components/CopyableServerText';
import { sendFormRequest } from '../lib/forms';

type Tab = 'overview' | 'database' | 'apply' | 'trust' | 'documents' | 'faq' | 'rules';

const tabs: { id: Tab; label: string; no: string }[] = [
    { id: 'overview', label: 'Overview', no: '01' },
    { id: 'database', label: 'Database', no: '02' },
    { id: 'apply', label: 'Applications', no: '03' },
    { id: 'trust', label: 'Get Trust', no: '04' },
    { id: 'documents', label: 'Documents', no: '05' },
    { id: 'faq', label: 'FAQ', no: '06' },
    { id: 'rules', label: 'Rules', no: '07' },
];

export default function RoutingClient() {
    const [activeTab, setActiveTab] = useState<Tab>('overview');

    return (
        <main>
            <PageHero
                eyebrow="Routing committee"
                title="Routing operations."
                lede="The committee oversees the physical and logical topology of NationCHAT - server links, peering requests, trust, and the documents that keep the mesh stable."
                meta={[
                    { label: 'Members', value: '03' },
                    { label: 'Channel', value: '#Routing-Com' },
                    { label: 'Uptime target', value: '99.9%' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] lg:gap-[48px]">
                        <aside className="lg:col-span-3">
                            <div className="lg:sticky lg:top-[132px]">
                                <span className="nc-label">Sections</span>
                                <nav className="mt-[14px] flex gap-[6px] overflow-x-auto pb-[4px] lg:block lg:overflow-visible lg:pb-0">
                                    {tabs.map((tab) => {
                                        const active = activeTab === tab.id;
                                        return (
                                            <button
                                                key={tab.id}
                                                type="button"
                                                onClick={() => setActiveTab(tab.id)}
                                                aria-current={active ? 'page' : undefined}
                                                className={`flex items-center gap-[10px] whitespace-nowrap rounded-[7px] px-[12px] py-[8px] text-[13.5px] transition-colors lg:w-full lg:rounded-none lg:border-l-2 lg:px-0 lg:pl-[14px] lg:py-[10px] lg:text-[14px] ${
                                                    active
                                                        ? 'bg-[var(--feature-bg)] text-[var(--ink)] lg:border-[var(--forest)] lg:bg-transparent'
                                                        : 'text-[var(--text-secondary)] hover:text-[var(--ink)] lg:border-transparent'
                                                }`}
                                            >
                                                <span className={`font-mono text-[10px] tracking-[0.08em] ${active ? 'text-[var(--forest)]' : 'opacity-60'}`}>
                                                    {tab.no}
                                                </span>
                                                <span className={active ? 'font-medium' : ''}>{tab.label}</span>
                                            </button>
                                        );
                                    })}
                                </nav>
                            </div>
                        </aside>

                        <div className="lg:col-span-9">
                            <div className="nc-card px-[22px] py-[24px] md:px-[32px] md:py-[30px]">
                                {activeTab === 'overview' && <OverviewTab />}
                                {activeTab === 'database' && <DatabaseTab />}
                                {activeTab === 'apply' && <ApplyTab />}
                                {activeTab === 'trust' && <TrustTab />}
                                {activeTab === 'documents' && <DocumentsTab />}
                                {activeTab === 'faq' && <FAQTab />}
                                {activeTab === 'rules' && <RulesTab />}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <PageCta
                eyebrow="Routing committee · #Routing-Com"
                title="Want to link a server?"
                lede="Read the documentation first, then send an application. Every request is reviewed by hand before a link is approved."
                primaryHref="/routing/server-applications"
                primaryLabel="Apply to link"
                secondaryHref="irc://irc.nationchat.org/Routing-Com"
                secondaryLabel="Join #Routing-Com"
            />
        </main>
    );
}

function TabHeading({ title, lede }: { title: string; lede?: string }) {
    return (
        <div className="mb-[22px]">
            <h2 className="font-serif font-semibold text-[24px] md:text-[26px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">{title}</h2>
            {lede && <p className="mt-[10px] text-[14.5px] leading-[25px] text-[var(--text-secondary)] max-w-[620px]">{lede}</p>}
        </div>
    );
}

function OverviewTab() {
    return (
        <div>
            <TabHeading
                title="Introduction."
                lede="NationCHAT runs a global mesh connected by high-speed links. Advanced routing keeps path selection tight and latency low."
            />
            <div className="nc-prose max-w-[680px]">
                <p>
                    The NationCHAT Routing Committee (RC) oversees the physical and logical topology of the network.
                    Our mission is to ensure a stable, low-latency, and DDoS-resilient infrastructure for all users.
                </p>
                <p>
                    We operate a global mesh of servers connected via high-speed links, employing advanced routing protocols
                    to optimize path selection and minimize latency.
                </p>
            </div>

            <div className="mt-[26px] grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[20px]">
                    <span className="nc-label">Committee</span>
                    <ul className="mt-[14px] space-y-[9px]">
                        {[
                            { name: 'BOSS', role: 'Chair' },
                            { name: 'Oaric', role: 'Member' },
                            { name: 'blacklist3d', role: 'Member' },
                        ].map((member) => (
                            <li key={member.name} className="flex items-center justify-between gap-[12px]">
                                <span className="flex items-center gap-[9px] text-[14px] text-[var(--ink)]">
                                    <span className="h-[5px] w-[5px] rounded-full bg-[var(--accent)]" />
                                    {member.name}
                                </span>
                                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">{member.role}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[20px]">
                    <span className="nc-label">Network</span>
                    <dl className="mt-[14px] grid grid-cols-2 gap-[14px]">
                        {[
                            { value: '3', label: 'Regions' },
                            { value: '99.9%', label: 'Uptime' },
                            { value: '<50ms', label: 'Avg latency' },
                            { value: 'IPv6', label: 'Ready' },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <dd className="font-serif font-semibold text-[20px] leading-[1.1] text-[var(--ink)]">{stat.value}</dd>
                                <dt className="mt-[4px] font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--text-secondary)]">{stat.label}</dt>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}

function DatabaseTab() {
    return (
        <div>
            <TabHeading
                title="Server database."
                lede="Every node currently linked into the mesh, with its addresses and the admin responsible for it."
            />
            <div className="overflow-x-auto">
                <table className="nc-table min-w-[560px]">
                    <thead>
                        <tr>
                            <th>Location</th>
                            <th>Address</th>
                            <th>Admin</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><span className="text-[var(--ink)] font-medium">Global RR</span></td>
                            <td><CopyableServerText address="irc.nationchat.org" /></td>
                            <td>Network</td>
                            <td>
                                <span className="nc-badge nc-badge-accent">
                                    <span className="h-[5px] w-[5px] rounded-full bg-current" />
                                    Online
                                </span>
                            </td>
                        </tr>
                        {[
                            { location: 'New York, USA', short: 'newyork', admin: 'BOSS' },
                            { location: 'San Jose, USA', short: 'sanjose', admin: 'Oaric' },
                            { location: 'Nuremberg, DE', short: 'nuremberg', admin: 'blacklist3d' },
                        ].map((node) => (
                            <tr key={node.short}>
                                <td><span className="text-[var(--ink)]">{node.location}</span></td>
                                <td>
                                    <div className="flex flex-col gap-[4px]">
                                        <CopyableServerText address={`${node.short}.nationchat.org`} />
                                        <CopyableServerText address={`${node.short}6.nationchat.org`} />
                                    </div>
                                </td>
                                <td>{node.admin}</td>
                                <td>
                                    <span className="nc-badge nc-badge-accent">
                                        <span className="h-[5px] w-[5px] rounded-full bg-current" />
                                        Online
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function ApplyTab() {
    const [appState, setAppState] = useState({ name: '', nick: '', location: '', motivation: '' });
    const [appStatus, setAppStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    const submitApplication = async () => {
        if (appStatus === 'sending') return;
        setAppStatus('sending');
        try {
            await sendFormRequest(`[Routing] Link application - ${appState.name || appState.nick || 'server'}`, {
                'Project/Server Name': appState.name,
                'Admin Nickname': appState.nick,
                'Server Location': appState.location,
                Motivation: appState.motivation,
            });
            setAppStatus('sent');
        } catch {
            setAppStatus('error');
        }
    };

    return (
        <div className="max-w-[640px]">
            <TabHeading
                title="Link application."
                lede="We are looking for stable, high-performance servers in under-served regions. Applications are reviewed manually by the committee."
            />

            <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[20px]">
                <span className="nc-label">Requirements</span>
                <ul className="mt-[12px] space-y-[8px]">
                    {[
                        'Static IPv4 and IPv6 addresses.',
                        'Minimum 1Gbps uplink.',
                        'DDoS protection, or the ability to route via our protected hubs.',
                        'UnrealIRCd 6.x and Anope 2.0 knowledge.',
                        '24/7 uptime commitment.',
                    ].map((item) => (
                        <li key={item} className="flex gap-[12px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                            <span className="font-mono text-[10px] leading-[23px] text-[var(--forest)]">-</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            <form className="mt-[24px] space-y-[18px]" onSubmit={(event) => event.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-[16px]">
                    <div>
                        <label className="nc-label block" htmlFor="routing-name">Project / server name</label>
                        <input
                            id="routing-name"
                            type="text"
                            value={appState.name}
                            onChange={(event) => setAppState({ ...appState, name: event.target.value })}
                            className="nc-input mt-[8px]"
                            placeholder="e.g. MyIRCServer"
                        />
                    </div>
                    <div>
                        <label className="nc-label block" htmlFor="routing-nick">Admin nickname</label>
                        <input
                            id="routing-nick"
                            type="text"
                            value={appState.nick}
                            onChange={(event) => setAppState({ ...appState, nick: event.target.value })}
                            className="nc-input mt-[8px]"
                            placeholder="Your nick"
                        />
                    </div>
                </div>
                <div>
                    <label className="nc-label block" htmlFor="routing-location">Server location</label>
                    <input
                        id="routing-location"
                        type="text"
                        value={appState.location}
                        onChange={(event) => setAppState({ ...appState, location: event.target.value })}
                        className="nc-input mt-[8px]"
                        placeholder="City, Country, Provider"
                    />
                </div>
                <div>
                    <label className="nc-label block" htmlFor="routing-motivation">Motivation</label>
                    <textarea
                        id="routing-motivation"
                        value={appState.motivation}
                        onChange={(event) => setAppState({ ...appState, motivation: event.target.value })}
                        className="nc-input mt-[8px] min-h-[120px] resize-y"
                        placeholder="Why do you want to link?"
                    />
                </div>
                <button
                    type="button"
                    onClick={submitApplication}
                    disabled={appStatus === 'sending'}
                    className="btn-primary inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[9px] px-[22px] text-[14px] font-semibold disabled:opacity-60"
                >
                    {appStatus === 'sending' ? (
                        <>
                            <i className="fa-solid fa-circle-notch fa-spin" /> Submitting...
                        </>
                    ) : appStatus === 'sent' ? (
                        <>Application received <i className="fa-solid fa-check" /></>
                    ) : appStatus === 'error' ? (
                        <>Send failed - email routing-com@nationchat.org <i className="fa-solid fa-rotate-left" /></>
                    ) : (
                        'Submit application'
                    )}
                </button>
                <p className="text-center font-mono text-[10.5px] leading-[18px] text-[var(--text-secondary)]">
                    {appStatus === 'sent'
                        ? 'The Routing Committee has been notified and will reach out.'
                        : 'Applications are reviewed manually by the Routing Committee via email or IRC.'}
                </p>
            </form>
        </div>
    );
}

function TrustTab() {
    return (
        <div>
            <TabHeading
                title="Trust & security."
                lede="To prevent abuse, we maintain a strict trust policy for new connections. Users may need to verify their identity to bypass certain restrictions."
            />
            <div className="grid md:grid-cols-2 gap-[16px]">
                <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[20px]">
                    <span className="nc-label">Process</span>
                    <h3 className="mt-[10px] font-serif font-semibold text-[19px] text-[var(--ink)]">Vetting process</h3>
                    <p className="mt-[8px] text-[14px] leading-[24px] text-[var(--text-secondary)]">
                        All new servers undergo a 30-day trial period. During this time, they are monitored for stability and compliance with network policies.
                    </p>
                </div>
                <div className="rounded-[10px] border border-[var(--border-color)] bg-[var(--feature-bg)] p-[20px]">
                    <span className="nc-label">Status</span>
                    <h3 className="mt-[10px] font-serif font-semibold text-[19px] text-[var(--ink)]">Get trusted</h3>
                    <p className="mt-[8px] text-[14px] leading-[24px] text-[var(--text-secondary)]">
                        Users can apply for &apos;Trusted&apos; status to bypass anti-flood and connection limits.
                    </p>
                    <a href="/contact/" className="nc-link mt-[14px] font-medium">
                        Apply for trust &rarr;
                    </a>
                </div>
            </div>
        </div>
    );
}

function DocumentsTab() {
    return (
        <div>
            <TabHeading
                title="Technical documentation."
                lede="The current reference documents for existing and prospective server administrators."
            />
            <div className="divide-y divide-[var(--border-color)] border-t border-[var(--border-color)]">
                {[
                    { title: 'Routing Policy v2.0', size: '142 KB', date: '2025-10-12', kind: 'PDF' },
                    { title: 'Server Configuration Standards', size: '2.1 MB', date: '2025-11-01', kind: 'CODE' },
                    { title: 'Peering Agreement', size: '85 KB', date: '2024-05-20', kind: 'TXT' },
                ].map((doc, index) => (
                    <div key={doc.title} className="flex items-start justify-between gap-[18px] py-[16px]">
                        <div className="flex items-baseline gap-[14px]">
                            <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--forest)]">
                                DOC {String(index + 1).padStart(2, '0')}
                            </span>
                            <div>
                                <h3 className="font-serif font-semibold text-[17.5px] leading-[1.3] text-[var(--ink)]">{doc.title}</h3>
                                <p className="mt-[4px] font-mono text-[10.5px] tracking-[0.06em] text-[var(--text-secondary)]">
                                    {doc.kind} · {doc.size} · Updated {doc.date}
                                </p>
                            </div>
                        </div>
                        <span className="nc-badge">{doc.kind}</span>
                    </div>
                ))}
            </div>
            <p className="mt-[22px] text-[13.5px] leading-[23px] text-[var(--text-secondary)]">
                Need a document that is not listed here? Ask in{' '}
                <a href="irc://irc.nationchat.org/Routing-Com" className="nc-link">#Routing-Com</a>{' '}
                or read the{' '}
                <a href="/routing/documentation/" className="nc-link">documentation library</a>.
            </p>
        </div>
    );
}

function FAQTab() {
    return (
        <div>
            <TabHeading
                title="Frequently asked questions."
                lede="The questions applicants ask most before submitting a link request."
            />
            <div className="divide-y divide-[var(--border-color)] border-t border-[var(--border-color)]">
                {[
                    { q: 'How do I link my server?', a: "Please review the requirements in the 'Applications' tab. If you meet the criteria, submit a request via the form or contact the Routing Committee in #Routing." },
                    { q: 'What software does NationCHAT use?', a: 'We run on UnrealIRCd 6.x and use Anope 2.0 for network services.' },
                    { q: 'Do you support IPv6?', a: 'Yes, full IPv6 support is mandatory for all new linked servers to ensure future-proofing.' },
                    { q: 'What are the uptime requirements?', a: 'Hub servers must maintain 99.9% uptime. Leaf servers are expected to be stable but have slightly more leniency.' },
                    { q: 'Can I link a leaf server?', a: 'Yes, we accept leaf node applications from under-served geographic regions.' },
                ].map((item, index) => (
                    <div key={item.q} className="py-[16px]">
                        <div className="flex gap-[14px]">
                            <span className="font-mono text-[10px] leading-[24px] tracking-[0.08em] text-[var(--forest)]">
                                Q{String(index + 1).padStart(2, '0')}
                            </span>
                            <h3 className="font-serif font-semibold text-[18px] leading-[1.35] text-[var(--ink)]">{item.q}</h3>
                        </div>
                        <p className="mt-[6px] pl-[28px] text-[14px] leading-[24px] text-[var(--text-secondary)]">{item.a}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function RulesTab() {
    return (
        <div>
            <TabHeading
                title="Routing protocol & rules."
                lede="To ensure the stability and security of NationCHAT, all server administrators must adhere to the following protocols."
            />
            <div className="nc-prose max-w-[680px]">
                <h3>1. Unauthorized linking</h3>
                <p>No server may link to another network or unauthorized server without explicit approval from the Routing Committee. Split-routing is strictly prohibited.</p>

                <h3>2. Server configuration</h3>
                <ul>
                    <li>Leaf servers must be configured as clients only (no further linking allowed).</li>
                    <li>Hubs must have high-bandwidth connections and DDoS mitigation.</li>
                    <li>All servers must sync their clocks via NTP.</li>
                </ul>

                <h3>3. Operator privileges</h3>
                <p>Oper privileges and flags are standardized across the network. Local operators should not have global kill/line capabilities unless authorized.</p>

                <h3>4. User privacy</h3>
                <p>Server admins are strictly forbidden from logging private user messages or sensitive data (passwords, IP addresses outside of necessary bans).</p>
            </div>
        </div>
    );
}
