import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Sangele',
    description: 'Sangele - Helper of the NationCHAT IRC network.',
    path: '/staff/sangele',
});

export default function SangelePage() {
    return (
        <StaffProfile
            name="Sangele"
            role="Helper"
            bio="Official NationCHAT Helper, always ready to lend a hand to newcomers and regulars alike."
            facts={[
                { label: "In Real Life", value: "Filip" },
                { label: "Location", value: "Romania" },
                { label: "Position", value: "Helper" },
            ]}
        />
    );
}
