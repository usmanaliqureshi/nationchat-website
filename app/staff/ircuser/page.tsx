import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - IRCuser',
    description: 'IRCuser - Senior Administrator and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/ircuser',
});

export default function IrcuserPage() {
    return (
        <StaffProfile
            name="IRCuser"
            role="Senior Administrator · IRC Operator"
            bio="Official NationCHAT Senior Administrator and IRC Operator, managing the network daily."
            facts={[
                { label: "In Real Life", value: "IRCuser" },
                { label: "Location", value: "Romania" },
                { label: "Position", value: "Senior Administrator, IRC Operator" },
            ]}
        />
    );
}
