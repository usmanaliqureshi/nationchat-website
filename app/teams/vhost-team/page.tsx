import { buildMetadata } from '../../lib/seo';
import Link from 'next/link';
import TeamProfile from '../../components/TeamProfile';

export const metadata = buildMetadata({
    title: 'Vhost Team',
    description: 'The NationCHAT VHost Team reviews and approves custom virtual-host cloaks to keep your privacy intact.',
    path: '/teams/vhost-team',
});

export default function VhostTeamPage() {
    return (
        <TeamProfile
            title="Vhost team."
            lede="They review and approve custom virtual-host cloaks, so your real host stays hidden and your identity stays private."
            channel="#help"
            intro={
                <>
                    <p>
                        We review and approve custom vHosts, keeping your real ISP host hidden behind something a
                        little more creative. Be patient and respectful. We do it for free, and for you.
                    </p>
                    <p>
                        Need assistance? Join <code>#help</code> or check the{' '}
                        <Link href="/request/vhost">vHost request page</Link> for the full rules and examples.
                    </p>
                </>
            }
            members={[
                { name: 'BOSS', role: 'Founder, President, Coder, IRC Operator', position: 'Project Lead', location: 'Pakistan', extra: 'boss@nationchat.org', href: '/staff/boss' },
                { name: 'blacklist3d', role: 'Founder, President, Coder, IRC Operator', position: 'Coordinator', location: 'Pakistan', extra: 'blacklisted@nationchat.org', href: '/staff/blacklist3d' },
                { name: 'Oaric', role: 'Founder, President, Coder, IRC Operator', position: 'Staff', location: 'Maldives', extra: 'oaric@nationchat.org', href: '/staff/oaric' },
                { name: 'stell', role: 'Official NationCHAT Developer, IRC Operator', position: 'Staff', location: 'United Kingdom', extra: 'stell@nationchat.org', href: '/staff/stell' },
                { name: 'ace', role: 'Official NationCHAT Senior Coordinator', position: 'Staff', location: 'United Kingdom', extra: 'ace@nationchat.org', href: '/staff/ace' },
            ]}
            cta={{ href: '/request/vhost', label: 'Request a custom vhost', secondaryHref: '/help', secondaryLabel: 'Help topics' }}
        />
    );
}
