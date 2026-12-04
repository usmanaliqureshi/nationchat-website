import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - blacklist3d',
    description: 'blacklist3d - Founder, Vice President and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/blacklist3d',
});

export default function Blacklist3dPage() {
    return (
        <StaffProfile
            name="blacklist3d"
            role="Founder · Vice President · IRC Operator"
            bio="Founder and Vice President of NationCHAT, and an IRC Operator on the network. Part of the small team that built and nurtured the NationCHAT community."
            facts={[
                { label: "In Real Life", value: "Waheed Ur Rehman" },
                { label: "Location", value: "Qatar" },
                { label: "Position", value: "Founder, Vice President, IRC Operator" },
            ]}
        />
    );
}
