import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';

import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'ZNC Commands',
    description: 'Automation commands for the free NationCHAT ZNC bouncer - auto-login to X, set your host mask and login to the vhost service.',
    path: '/help/znc-commands',
});

const automation = [
    {
        n: '01',
        title: 'Login to X',
        desc: 'Automatically identify with X when the bouncer connects, so your username stays online even while your client is closed.',
        code: 'PRIVMSG X@channels.nationchat.org :LOGIN your-x-username your-x-password',
    },
    {
        n: '02',
        title: 'Set your X mask',
        desc: 'Works only if you are logged in to X. This applies the hidden host to whichever nickname the bouncer is using.',
        code: 'mode %nick% +x',
    },
    {
        n: '03',
        title: 'Login to H',
        desc: 'Only needed if you have a custom vhost registered for your account.',
        code: 'PRIVMSG H :LOGIN nickname password',
    },
];

export default function ZncCommandsPage() {
    return (
        <main>
            <PageHero
                eyebrow="BNC automation"
                title="ZNC commands."
                lede="Commands used for automation on your free NationCHAT ZNC bouncer. Keep yourself logged in, masked and secured 24/7."
                meta={[
                    { label: 'Commands', value: `${automation.length}` },
                    { label: 'Module', value: 'Perform' },
                    { label: 'Support', value: '#NationBNC' },
                ]}
            />

            <PageSection
                eyebrow="Setup"
                title="Add them to Perform."
                lede="Open Network Modules → Perform and paste the lines below into the Commands box, one per line. The bouncer replays them on every connect."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                    {automation.map((a) => (
                        <div key={a.n} className="nc-card p-[24px] md:p-[26px] flex flex-col">
                            <div className="flex items-baseline justify-between gap-[12px]">
                                <h2 className="font-serif font-semibold text-[21px] leading-[1.3] tracking-[-0.01em] text-[var(--ink)]">
                                    {a.title}
                                </h2>
                                <span className="font-mono text-[11px] tracking-[0.1em] text-[var(--forest)] dark:text-[#7fd0a8]">
                                    {a.n}
                                </span>
                            </div>
                            <p className="mt-[8px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">{a.desc}</p>
                            <div className="mt-auto pt-[16px]">
                                <pre className="nc-pre text-[12px] leading-[19px]" style={{ whiteSpace: "pre" }}>{a.code}</pre>
                            </div>
                        </div>
                    ))}

                    <div className="nc-card p-[24px] md:p-[26px] flex flex-col">
                        <h2 className="font-serif font-semibold text-[21px] leading-[1.3] tracking-[-0.01em] text-[var(--ink)]">
                            Custom vhost?
                        </h2>
                        <p className="mt-[8px] text-[13.5px] leading-[22px] text-[var(--text-secondary)]">
                            Step 03 only applies if you already had a vhost created for your account. Request one
                            first, then add the login line.
                        </p>
                        <Link href="/request/vhost" className="nc-link mt-auto pt-[14px] text-[13px]">
                            Request a vhost <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>

                <div className="mt-[28px]">
                    <Note>
                        Not all commands are listed here. If your ZNC is not connecting, join{' '}
                        <span className="font-mono text-[var(--ink)]">#NationBNC</span> for help with your bouncer.
                    </Note>
                </div>
            </PageSection>

            <PageCta
                eyebrow="Bouncer fleet · ZNC"
                title="Bouncer not connecting?"
                lede="#NationBNC is staffed by the people who run the fleet. Bring the error you see and they will sort it out."
                primaryHref="/webchat?channel=NationBNC"
                primaryLabel="Join #NationBNC"
                secondaryHref="/request/bnc"
                secondaryLabel="Request a bouncer"
            />
        </main>
    );
}
