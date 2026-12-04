import Link from 'next/link';
import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Forum Login',
    description: 'How to get access to the NationCHAT community forums, accounts are reviewed by staff and confirmed by email.',
    path: '/forum/forum-login',
});

// There is no forum sign-in backend behind this static site. The previous
// form accepted any username and password and simply redirected, which told
// users they were logged in when nothing had happened. This page now says
// what actually works instead of collecting credentials.
export default function ForumLoginPage() {
    return (
        <>
            <PageHero
                eyebrow="BBPress account"
                title="Forum access."
                lede="How forum accounts work on NationCHAT, and where the conversation actually happens."
                meta={[
                    { label: 'Portal', value: 'BBPress' },
                    { label: 'Delivery', value: 'Email' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[600px]">
                        <div className="nc-card p-[28px] md:p-[34px]">
                            <span className="nc-label">How it works</span>
                            <div className="mt-[14px] nc-prose">
                                <p>
                                    Forum accounts are created by staff on request. Once your request is approved you
                                    will receive an email with a link to set your password and sign in.
                                </p>
                                <p>
                                    Most NationCHAT discussion happens live on IRC. You can join it straight from the
                                    browser. No account required.
                                </p>
                            </div>

                            <div className="mt-[22px] flex flex-col sm:flex-row gap-[10px]">
                                <Link
                                    href="/forum/forum-register"
                                    className="btn-primary h-[46px] px-[20px] rounded-[9px] inline-flex items-center justify-center text-[14px] font-semibold"
                                >
                                    Request an account
                                </Link>
                                <Link
                                    href="/webchat"
                                    className="btn-ghost h-[46px] px-[20px] rounded-[9px] inline-flex items-center justify-center text-[14px] font-medium"
                                >
                                    Open webchat
                                </Link>
                            </div>

                            <div className="mt-[24px] pt-[18px] border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-[10px] text-[13.5px] text-[var(--text-secondary)]">
                                <Link href="/forum/forum-register" className="hover:text-[var(--forest)] transition-colors">
                                    New to the forums? <span className="text-[var(--forest)] font-semibold">Create an account</span>
                                </Link>
                                <Link href="/forum/forum-lost-password" className="hover:text-[var(--forest)] transition-colors">
                                    Forgot your password? <span className="text-[var(--forest)] font-semibold">Recover it</span>
                                </Link>
                            </div>
                        </div>

                        <div className="mt-[20px]">
                            <Note>
                                Discussion on NationCHAT is live-flavored. Most conversation happens in IRC channels,
                                but classic forum threads are also available.
                            </Note>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
