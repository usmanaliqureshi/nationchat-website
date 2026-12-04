import { buildMetadata } from '../lib/seo';
import PageHero from '../components/PageHero';

export const metadata = buildMetadata({
    title: 'Training Session Answers',
    description: 'Answers to the NationCHAT training session. This content is password protected.',
    path: '/training-session-2-answers',
});

export default function TrainingSession2AnswersPage() {
    return (
        <>
            <PageHero
                eyebrow="Protected content"
                title="Training session answers."
                lede="This content is password protected. Enter the password below to view it."
                meta={[
                    { label: 'Session', value: '02' },
                    { label: 'Access', value: 'Password' },
                ]}
            />

            <section className="bg-[var(--bg-main)] py-[64px] md:py-[84px]">
                <div className="nc-container">
                    <div className="mx-auto max-w-[520px]">
                        <div className="nc-card p-[28px] md:p-[34px]">
                            <span className="nc-label">Password required</span>
                            <form action="/training-session-2-answers" method="get" className="mt-[20px] space-y-[16px]">
                                <div>
                                    <label className="block nc-label mb-[7px]">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Enter password"
                                        className="nc-input"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="btn-primary h-[48px] w-full rounded-[9px] text-[14.5px] font-semibold"
                                >
                                    Unlock
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
