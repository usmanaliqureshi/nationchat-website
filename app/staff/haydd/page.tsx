import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Haydd',
    description: 'Haydd - Trainee and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/haydd',
});

export default function HayddPage() {
    return (
        <StaffProfile
            name="Haydd"
            role="Trainee · IRC Operator"
            bio="Official NationCHAT Trainee and an IRC Operator, learning the ropes of the network."
            facts={[
                { label: "In Real Life", value: "Christian Eriksen" },
                { label: "Location", value: "Cannes, France" },
                { label: "Position", value: "Trainee, IRC Operator" },
            ]}
        />
    );
}
