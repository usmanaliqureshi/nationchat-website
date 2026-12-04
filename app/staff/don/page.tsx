import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - DON',
    description: 'DON - Helper of the NationCHAT IRC network.',
    path: '/staff/don',
});

export default function DonPage() {
    return (
        <StaffProfile
            name="DON"
            role="Helper"
            bio="Official NationCHAT Helper, always ready to lend a hand to newcomers and regulars alike."
            facts={[
                { label: "In Real Life", value: "Mohammad Tayyab Ramzan" },
                { label: "Location", value: "Gujranwala, Punjab, Pakistan" },
                { label: "Position", value: "Helper" },
            ]}
        />
    );
}
