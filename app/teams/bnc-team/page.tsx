import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import TeamProfile from '../../components/TeamProfile';

export const metadata = buildMetadata({
    title: 'BNC Team',
    description: 'The NationCHAT BNC Team manages free ZNC bouncer accounts, keeping your IRC identity alive 24/7 via our free proxy service.',
    path: '/teams/bnc-team',
});

export default function BncTeamPage() {
    return (
        <TeamProfile
            title="NationBNC team."
            lede="The people behind our free ZNC bouncer service. They keep your IRC identity alive 24/7."
            channel="#NationBNC"
            contact="bnc@nationchat.org"
            intro={
                <>
                    <p>
                        We manage and maintain the free BNC service on NationCHAT. Whether you need a ZNC account,
                        help configuring it, or support with any bouncer issue, we are here to help.
                    </p>
                    <p>
                        Ask us in <code>#NationBNC</code>, request an account from the{' '}
                        <Link href="/request/bnc">BNC request page</Link>, or email{' '}
                        <a href="mailto:bnc@nationchat.org">bnc@nationchat.org</a>.
                    </p>
                </>
            }
            members={[
                { name: 'BOSS', role: 'Official NationCHAT Developer, Public Relations & Web Support, IRC Operator', position: 'Leader', location: 'Romania', extra: 'boss@nationchat.org', href: '/staff/boss' },
                { name: 'blacklist3d', role: 'Founder, Vice President, IRC Operator', position: 'Leader', location: 'Qatar', extra: 'blacklist3d@nationchat.org', href: '/staff/blacklist3d' },
                { name: 'Oaric', role: 'Founder, IRC Operator', position: 'Leader', location: 'Republic of Maldives', extra: 'oaric@nationchat.org', href: '/staff/oaric' },
                { name: 'stell', role: 'Official NationCHAT Developer, IRC Operator', position: 'Leader', location: 'United Kingdom', extra: 'stell@nationchat.org', href: '/staff/stell' },
                { name: 'ace', role: 'Official NationCHAT Senior Coordinator', position: 'Staff', location: 'United Kingdom', extra: 'ace@nationchat.org', href: '/staff/ace' },
            ]}
            cta={{ href: '/request/bnc', label: 'Request a BNC account', secondaryHref: '/help', secondaryLabel: 'Help topics' }}
        />
    );
}
