import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Pagal^',
    description: 'Pagal^ - Senior Coordinator of the NationCHAT IRC network.',
    path: '/staff/pagal',
});

export default function PagalPage() {
    return (
        <StaffProfile
            name="Pagal^"
            role="Senior Coordinator"
            bio="Official NationCHAT Senior Coordinator, keeping the community safe and fun."
            facts={[
                { label: "In Real Life", value: "Muhammad Sheraz" },
                { label: "Location", value: "Lahore, Pakistan" },
                { label: "Position", value: "Senior Coordinator" },
            ]}
        />
    );
}
