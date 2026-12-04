import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - ace',
    description: 'ace - Senior Coordinator of the NationCHAT IRC network.',
    path: '/staff/ace',
});

export default function AcePage() {
    return (
        <StaffProfile
            name="ace"
            role="Senior Coordinator"
            bio="Official NationCHAT Senior Coordinator, part of the team that keeps the community running."
            facts={[
                { label: "In Real Life", value: "Ace" },
                { label: "Location", value: "United Kingdom" },
                { label: "Position", value: "Senior Coordinator" },
            ]}
        />
    );
}
