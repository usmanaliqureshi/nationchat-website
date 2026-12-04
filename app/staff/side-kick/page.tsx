import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - side-kick',
    description: 'side-kick - Founder, Network Support and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/side-kick',
});

export default function SideKickPage() {
    return (
        <StaffProfile
            name="side-kick"
            role="Founder · Network Support · IRC Operator"
            bio="Founder and Network Support for NationCHAT, and an IRC Operator on the network. One of the original members behind the network since 2014."
            facts={[
                { label: "In Real Life", value: "Ryan" },
                { label: "Location", value: "New Zealand" },
                { label: "Position", value: "Founder, Network Support, IRC Operator" },
            ]}
        />
    );
}
