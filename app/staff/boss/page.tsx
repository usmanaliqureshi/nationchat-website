import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - BOSS',
    description: 'BOSS - Founder, President, Coder and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/boss',
});

export default function BossPage() {
    return (
        <StaffProfile
            name="BOSS"
            role="Founder · President · Coder · IRC Operator"
            bio="Founder, President and Coder of NationCHAT, and one of the network's longest-serving IRC Operators. BOSS has been building and running the network since its very beginning in 2014."
            facts={[
                { label: "In Real Life", value: "Usman Ali Qureshi" },
                { label: "Location", value: "Pakistan" },
                { label: "Website", value: "https://usmanaliqureshi.com", href: "https://usmanaliqureshi.com", linkText: "usmanaliqureshi.com" },
                { label: "Position", value: "Founder, President, Coder, IRC Operator" },
            ]}
        />
    );
}
