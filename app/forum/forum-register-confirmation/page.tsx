import Link from 'next/link';
import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Forum Register Confirmation',
    description: 'Your NationCHAT forum registration is complete. Check your e-mail to activate your account.',
    path: '/forum/forum-register-confirmation',
});

export default function ForumRegisterConfirmationPage() {
    return (
        <>
            <PageHero
                eyebrow="BBPress account"
                title="Registration received."
                lede="One more step. Activate your account from the email we just sent."
                meta={[
                    { label: 'Status', value: 'Awaiting email' },
                    { label: 'Delivery', value: 'Email' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[560px]">
                        <div className="nc-card p-[28px] md:p-[34px]">
                            <span className="nc-label">Check your inbox</span>
                            <h2 className="mt-[12px] font-serif text-[24px] leading-[1.2] text-[var(--ink)]">
                                Activate your account.
                            </h2>
                            <p className="mt-[10px] text-[14.5px] leading-[24px] text-[var(--text-secondary)]">
                                Please check your email. You will need to click the confirmation link in the message we
                                just sent you to activate your account.
                            </p>

                            <div className="mt-[22px] flex flex-col sm:flex-row gap-[10px]">
                                <Link
                                    href="/forum/forum-login"
                                    className="btn-primary h-[46px] px-[20px] rounded-[9px] inline-flex items-center justify-center text-[14px] font-semibold"
                                >
                                    Go to login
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
                                Did not receive the email? Check your spam folder, or request new confirmation details
                                from the login page.
                            </Note>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
