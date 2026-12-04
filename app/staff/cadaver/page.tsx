import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Cadaver',
    description: 'Cadaver - Helper of the NationCHAT IRC network.',
    path: '/staff/cadaver',
});

export default function CadaverPage() {
    return (
        <StaffProfile
            name="Cadaver"
            role="Helper"
            bio="Official NationCHAT Helper, always ready to lend a hand to newcomers and regulars alike."
            facts={[
                { label: "In Real Life", value: "Cadaver" },
                { label: "Location", value: "Pablo, Mexico" },
                { label: "Position", value: "Helper" },
            ]}
        />
    );
}
