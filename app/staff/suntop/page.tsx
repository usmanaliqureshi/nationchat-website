import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Suntop',
    description: 'Suntop - Senior Administrator of the NationCHAT IRC network.',
    path: '/staff/suntop',
});

export default function SuntopPage() {
    return (
        <StaffProfile
            name="Suntop"
            role="Senior Administrator"
            bio="Official NationCHAT Senior Administrator, helping run and manage the network."
            facts={[
                { label: "In Real Life", value: "Wizard Suntop" },
                { label: "Location", value: "Norway" },
                { label: "Position", value: "Senior Administrator" },
            ]}
        />
    );
}
