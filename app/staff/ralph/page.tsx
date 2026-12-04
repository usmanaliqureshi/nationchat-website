import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Ralph',
    description: 'Ralph - Helper of the NationCHAT IRC network.',
    path: '/staff/ralph',
});

export default function RalphPage() {
    return (
        <StaffProfile
            name="Ralph"
            role="Helper"
            bio="Official NationCHAT Helper, always ready to lend a hand to newcomers and regulars alike."
            facts={[
                { label: "In Real Life", value: "Sorin" },
                { label: "Location", value: "Romania" },
                { label: "Position", value: "Helper" },
            ]}
        />
    );
}
