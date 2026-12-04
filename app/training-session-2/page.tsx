import { buildMetadata } from '../lib/seo';
import Link from 'next/link';
import PageHero from '../components/PageHero';

export const metadata = buildMetadata({
    title: 'Training: Session #2',
    description: 'Training Session #2 for NationCHAT staff and helpers. This content is password protected.',
    path: '/training-session-2',
});

export default function TrainingSession2Page() {
    return (
        <>
            <PageHero
                eyebrow="Protected content"
                title="Training session #2."
                lede="Staff training material: notes, scenarios and follow-ups for the second session."
                meta={[
                    { label: 'Session', value: '02' },
                    { label: 'Access', value: 'Password' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[520px]">
                        <div className="nc-card p-[28px] md:p-[34px]">
                            <span className="nc-label">Unlock</span>
                            <h2 className="mt-[12px] font-serif text-[24px] leading-[1.2] text-[var(--ink)]">
                                Enter the session password.
                            </h2>
                            <p className="mt-[8px] text-[14px] leading-[23px] text-[var(--text-secondary)]">
                                This content is password protected. The password was shared in the staff channel.
                            </p>
                            <form action="/training-session-2" method="get" className="mt-[22px] space-y-[16px]">
                                <div>
                                    <label htmlFor="password" className="block nc-label mb-[7px]">
                                        Password
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        name="password"
                                        placeholder="Enter password"
                                        className="nc-input"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn-primary h-[46px] w-full rounded-[9px] text-[14.5px] font-semibold"
                                >
                                    Unlock session
                                </button>
                            </form>
                            <div className="mt-[20px] border-t border-[var(--border-color)] pt-[16px] text-[12.5px] leading-[21px] text-[var(--text-secondary)]">
                                Lost the password? Ask a{' '}
                                <Link href="/staff" className="nc-link">
                                    coordinator
                                </Link>{' '}
                                or ping <code className="font-mono text-[12px]">#help</code>.
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
