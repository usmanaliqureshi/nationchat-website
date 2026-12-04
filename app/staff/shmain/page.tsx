import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - ShMaIn',
    description: 'ShMaIn - Senior Administrator and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/shmain',
});

export default function ShmainPage() {
    return (
        <StaffProfile
            name="ShMaIn"
            role="Senior Administrator · IRC Operator"
            bio="Official NationCHAT Senior Administrator and an IRC Operator on the network."
            facts={[
                { label: "In Real Life", value: "Juan Jesús Gonzalez Salinas" },
                { label: "Location", value: "Tamaulipas, Mexico" },
                { label: "Website", value: "www.ZonamIRC.com", href: "https://www.zonamirc.com", linkText: "www.ZonamIRC.com" },
                { label: "Position", value: "Senior Administrator, IRC Operator" },
            ]}
        />
    );
}
