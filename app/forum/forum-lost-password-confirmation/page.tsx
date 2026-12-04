import Link from 'next/link';
import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Forum Lost Password Confirmation',
    description: 'Check your email for the confirmation link to reset your NationCHAT forum password.',
    path: '/forum/forum-lost-password-confirmation',
});

export default function ForumLostPasswordConfirmationPage() {
    return (
        <>
            <PageHero
                eyebrow="BBPress account"
                title="Check your email."
                lede="A confirmation link is on its way. Follow it to set a new password."
                meta={[
                    { label: 'Next step', value: 'Set password' },
                    { label: 'Delivery', value: 'Email' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[560px]">
                        <div className="nc-card p-[28px] md:p-[34px]">
                            <span className="nc-label">Next step</span>
                            <h2 className="mt-[12px] font-serif text-[24px] leading-[1.2] text-[var(--ink)]">
                                Set a new password.
                            </h2>
                            <p className="mt-[10px] text-[14.5px] leading-[24px] text-[var(--text-secondary)]">
                                Check your email for the confirmation link. Follow it to set a new password for your
                                forum account.
                            </p>

                            <div className="mt-[22px] flex flex-col sm:flex-row gap-[10px]">
                                <Link
                                    href="/forum/forum-login"
                                    className="btn-primary h-[46px] px-[20px] rounded-[9px] inline-flex items-center justify-center text-[14px] font-semibold"
                                >
                                    Back to login
                                </Link>
                                <Link
                                    href="/forums"
                                    className="btn-ghost h-[46px] px-[20px] rounded-[9px] inline-flex items-center justify-center text-[14px] font-medium"
                                >
                                    Browse forums
                                </Link>
                            </div>
                        </div>

                        <div className="mt-[20px]">
                            <Note>
                                The confirmation link expires after a limited time. If no email arrives, check your
                                spam folder or request a new link from the lost password page.
                            </Note>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
