import { buildMetadata } from '../../lib/seo';
import TeamProfile from '../../components/TeamProfile';

export const metadata = buildMetadata({
    title: 'Abuse Team',
    description: 'The NationCHAT Abuse Team handles reports, spam, ban appeals and network-wide abuse. Complaints are taken seriously.',
    path: '/teams/abuse-team',
});

export default function AbuseTeamPage() {
    return (
        <TeamProfile
            title="Abuse team."
            lede="Reports, spam, ban appeals and network-wide abuse. Complaints are taken seriously."
            channel="#help"
            contact="abuse@nationchat.org"
            intro={
                <>
                    <p>
                        We handle reports of abuse, spam, takeovers and network-wide misconduct, as well as ban
                        appeals. Every complaint is taken seriously.
                    </p>
                    <p>
                        You can reach us directly by email, or report abuse in <code>#help</code>. The relevant team
                        member will pick it up. Include times, nicks and, where possible, channel logs.
                    </p>
                </>
            }
            members={[
                { name: 'Oaric', role: 'Founder, IRC Operator', position: 'Leader', location: 'Republic of Maldives', extra: 'oaric@nationchat.org', href: '/staff/oaric' },
                { name: 'blacklist3d', role: 'Founder, Vice President, IRC Operator', position: 'Coordinator', location: 'Pakistan', extra: 'blacklisted@nationchat.org', href: '/staff/blacklist3d' },
                { name: 'BOSS', role: 'Founder, President, Coder, IRC Operator', position: 'Coordinator', location: 'Pakistan', extra: 'boss@nationchat.org', href: '/staff/boss' },
                { name: 'stell', role: 'Founder, President, Coder, IRC Operator', position: 'Coordinator', location: 'United Kingdom', extra: 'stell@nationchat.org', href: '/staff/stell' },
            ]}
            cta={{ href: '/account/complaints', label: 'File a complaint', secondaryHref: '/help', secondaryLabel: 'Help topics' }}
        />
    );
}
