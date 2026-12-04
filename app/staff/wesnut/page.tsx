import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Wesnut',
    description: 'Wesnut - IRC Operator of the NationCHAT IRC network.',
    path: '/staff/wesnut',
});

export default function WesnutPage() {
    return (
        <StaffProfile
            name="Wesnut"
            role="IRC Operator"
            bio="IRC Operator on the NationCHAT network, helping keep channels safe and welcoming."
            facts={[
                { label: "In Real Life", value: "Wesnut" },
                { label: "Location", value: "Canada" },
                { label: "Position", value: "IRC Operator" },
            ]}
        />
    );
}
