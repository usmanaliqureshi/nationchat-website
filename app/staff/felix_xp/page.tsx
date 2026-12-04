import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - felix_xp',
    description: 'felix_xp - Helper of the NationCHAT IRC network.',
    path: '/staff/felix_xp',
});

export default function FelixXpPage() {
    return (
        <StaffProfile
            name="felix_xp"
            role="Helper"
            bio="Official NationCHAT Helper, always ready to lend a hand to newcomers and regulars alike."
            facts={[
                { label: "In Real Life", value: "Pablo" },
                { label: "Location", value: "Argentina" },
                { label: "Position", value: "Helper" },
            ]}
        />
    );
}
