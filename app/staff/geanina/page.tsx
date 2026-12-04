import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Geanina',
    description: 'Geanina - IRC Operator of the NationCHAT IRC network.',
    path: '/staff/geanina',
});

export default function GeaninaPage() {
    return (
        <StaffProfile
            name="Geanina"
            role="IRC Operator"
            bio="IRC Operator on the NationCHAT network, helping keep channels safe and welcoming."
            facts={[
                { label: "In Real Life", value: "Geanina" },
                { label: "Location", value: "Romania" },
                { label: "Position", value: "IRC Operator" },
            ]}
        />
    );
}
