import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - Oaric',
    description: 'Oaric - Founder and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/oaric',
});

export default function OaricPage() {
    return (
        <StaffProfile
            name="Oaric"
            role="Founder · IRC Operator"
            bio="Co-founder and IRC Operator of NationCHAT. Oaric has been part of the team that runs the network since it started."
            facts={[
                { label: "In Real Life", value: "Oaric" },
                { label: "Location", value: "Republic of Maldives" },
                { label: "Position", value: "Founder, IRC Operator" },
            ]}
        />
    );
}
