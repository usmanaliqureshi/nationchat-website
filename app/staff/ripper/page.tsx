import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - ripper',
    description: 'ripper - IRC Operator of the NationCHAT IRC network.',
    path: '/staff/ripper',
});

export default function RipperPage() {
    return (
        <StaffProfile
            name="ripper"
            role="IRC Operator"
            bio="IRC Operator on the NationCHAT network, helping keep channels safe and welcoming."
            facts={[
                { label: "In Real Life", value: "ripper" },
                { label: "Location", value: "Romania" },
                { label: "Position", value: "IRC Operator" },
            ]}
        />
    );
}
