import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Cardinale',
    description: 'Cardinale - Developer and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/cardinale',
});

export default function CardinalePage() {
    return (
        <StaffProfile
            name="Cardinale"
            role="Developer · IRC Operator"
            bio="Official NationCHAT Developer and an IRC Operator on the network."
            facts={[
                { label: "In Real Life", value: "Ole R Botten" },
                { label: "Location", value: "Norway" },
                { label: "Position", value: "Developer, IRC Operator" },
            ]}
        />
    );
}
