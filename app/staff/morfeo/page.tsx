import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - morfeo',
    description: 'morfeo - Helper of the NationCHAT IRC network.',
    path: '/staff/morfeo',
});

export default function MorfeoPage() {
    return (
        <StaffProfile
            name="morfeo"
            role="Helper"
            bio="Official NationCHAT Helper, always ready to lend a hand to newcomers and regulars alike."
            facts={[
                { label: "In Real Life", value: "Fernando Perez Serrano" },
                { label: "Location", value: "Argentina" },
                { label: "Position", value: "Helper" },
            ]}
        />
    );
}
