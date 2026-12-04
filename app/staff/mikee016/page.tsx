import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Mikee016',
    description: 'Mikee016 - Helper of the NationCHAT IRC network.',
    path: '/staff/mikee016',
});

export default function Mikee016Page() {
    return (
        <StaffProfile
            name="Mikee016"
            role="Helper"
            bio="Official NationCHAT Helper, always ready to lend a hand to newcomers and regulars alike."
            facts={[
                { label: "In Real Life", value: "Michael" },
                { label: "Location", value: "New Jersey, USA" },
                { label: "Position", value: "Helper" },
            ]}
        />
    );
}
