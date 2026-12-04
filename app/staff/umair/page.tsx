import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - UmAiR',
    description: 'UmAiR - Trainee and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/umair',
});

export default function UmairPage() {
    return (
        <StaffProfile
            name="UmAiR"
            role="Trainee · IRC Operator"
            bio="Official NationCHAT Trainee and an IRC Operator, learning the ropes of the network."
            facts={[
                { label: "In Real Life", value: "Muhammad Umair Tariq" },
                { label: "Location", value: "Lahore, Pakistan" },
                { label: "Position", value: "Trainee, IRC Operator" },
            ]}
        />
    );
}
