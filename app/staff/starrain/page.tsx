import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - StarRain',
    description: 'StarRain - Trainee and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/starrain',
});

export default function StarrainPage() {
    return (
        <StaffProfile
            name="StarRain"
            role="Trainee · IRC Operator"
            bio="Official NationCHAT Trainee and an IRC Operator, learning the ropes of the network."
            facts={[
                { label: "In Real Life", value: "Yann" },
                { label: "Location", value: "Quebec, Canada" },
                { label: "Position", value: "Trainee, IRC Operator" },
            ]}
        />
    );
}
