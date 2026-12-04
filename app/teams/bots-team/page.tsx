import { buildMetadata } from '../../lib/seo';
import TeamProfile from '../../components/TeamProfile';

export const metadata = buildMetadata({
    title: 'Bots Team',
    description: 'The NationCHAT Bots Team operate and maintain the friendly bots that make channels livelier across the network.',
    path: '/teams/bots-team',
});

export default function BotsTeamPage() {
    return (
        <TeamProfile
            title="Bots team."
            lede="The operators behind our friendly bots. They run, maintain and support the free BOTs service across the network."
            channel="#bots"
            intro={
                <>
                    <p>
                        We operate and maintain the friendly bots that make channels livelier on NationCHAT. From
                        protection and trivia to statistics and weather, our eggdrops keep channels running 24/7.
                    </p>
                    <p>
                        We can be contacted via <code>#bots</code> for any reports, problems, notes or suggestions
                        regarding the service. There is an open helper position if you would like to join us.
                    </p>
                </>
            }
            members={[
                { name: 'ace', role: 'Official NationCHAT Senior Coordinator', position: 'Leader', location: 'United Kingdom', extra: 'ace@nationchat.org', href: '/staff/ace' },
                { name: 'stell', role: 'Official NationCHAT Developer, IRC Operator', position: 'Coordinator', location: 'United Kingdom', extra: 'stell@nationchat.org', href: '/staff/stell' },
                { name: 'Suntop', role: 'Official NationCHAT Senior Administrator', position: 'Staff', location: 'Norway', extra: 'suntop@nationchat.org', href: '/staff/suntop' },
                { name: 'Open position', role: '#bots Helper: report bugs, answer questions and help maintain the eggdrops.', position: 'Helper', location: 'Anywhere', open: true },
            ]}
            cta={{ href: '/request/bots', label: 'Request a bot', secondaryHref: '/help', secondaryLabel: 'Help topics' }}
        />
    );
}
