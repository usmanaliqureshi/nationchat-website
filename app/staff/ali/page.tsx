import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Ali',
    description: 'Ali - IRC Operator of the NationCHAT IRC network.',
    path: '/staff/ali',
});

export default function AliPage() {
    return (
        <StaffProfile
            name="Ali"
            role="IRC Operator"
            bio="IRC Operator on the NationCHAT network, helping keep channels safe and welcoming."
            facts={[
                { label: "In Real Life", value: "Ali" },
                { label: "Location", value: "Pakistan" },
                { label: "Position", value: "IRC Operator" },
            ]}
        />
    );
}
