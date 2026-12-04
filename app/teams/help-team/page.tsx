import { buildMetadata } from '../../lib/seo';
import TeamProfile from '../../components/TeamProfile';

export const metadata = buildMetadata({
    title: 'Help Team',
    description: 'The NationCHAT Help Team is the first line of support for questions about the network, commands, services and everything IRC.',
    path: '/teams/help-team',
});

export default function HelpTeamPage() {
    return (
        <TeamProfile
            title="Help team."
            lede="The first line of support. Questions about the network, commands, services and everything IRC."
            channel="#help"
            intro={
                <>
                    <p>
                        We are the friendly first line of support on NationCHAT. Stuck on a command, unsure about
                        services, or need any kind of help with IRC? Join us live in <code>#help</code>. The channel is
                        staffed around the clock by volunteers who do it for free, and for you.
                    </p>
                    <p>
                        No question is too small. If we cannot solve it ourselves, we will point you to the team or
                        person who can, and stay with you until it is sorted.
                    </p>
                </>
            }
            members={[
                { name: 'Oaric', role: 'Official NationCHAT Developer, Public Relations & Web Support, IRC Operator', position: 'Leader', location: 'Maldives', extra: 'Dhivehi, English', href: '/staff/oaric' },
                { name: 'stell', role: 'Official NationCHAT Developer, IRC Operator', position: 'Leader', location: 'United Kingdom', extra: 'English', href: '/staff/stell' },
                { name: 'ace', role: 'Official NationCHAT Senior Coordinator', position: 'Coordinator', location: 'United Kingdom', extra: 'English', href: '/staff/ace' },
                { name: 'Suntop', role: 'Official NationCHAT Senior Administrator', position: 'Staff', location: 'Norway', extra: 'Norwegian, English', href: '/staff/suntop' },
                { name: 'Pagal^', role: 'Official NationCHAT Senior Coordinator', position: 'Staff', location: 'Pakistan', extra: 'Urdu, English', href: '/staff/pagal' },
                { name: 'ShMaIn', role: 'Official NationCHAT Senior Administrator, IRC Operator', position: 'Staff', location: 'Mexico', extra: 'Spanish, English', href: '/staff/shmain' },
                { name: 'UmAiR', role: 'Official NationCHAT Trainee, IRC Operator', position: 'Staff', location: 'Pakistan', extra: 'Urdu, English', href: '/staff/umair' },
            ]}
            cta={{ href: '/webchat?channel=help', label: 'Join #help', secondaryHref: '/help', secondaryLabel: 'Help topics' }}
        />
    );
}
