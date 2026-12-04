import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - stell',
    description: 'stell - Developer and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/stell',
});

export default function StellPage() {
    return (
        <StaffProfile
            name="stell"
            role="Developer · IRC Operator"
            bio="Official NationCHAT Developer and an IRC Operator on the network, and a Senior Coordinator."
            facts={[
                { label: "In Real Life", value: "Stella" },
                { label: "Location", value: "United Kingdom" },
                { label: "Position", value: "Developer, IRC Operator" },
            ]}
        />
    );
}
