import { buildMetadata } from '../../lib/seo';
import StaffProfile from '../../components/StaffProfile';

export const metadata = buildMetadata({
    title: 'Staff - style',
    description: 'style - Developer, Public Relations & Web Support and IRC Operator of the NationCHAT IRC network.',
    path: '/staff/style',
});

export default function StylePage() {
    return (
        <StaffProfile
            name="style"
            role="Developer · Public Relations & Web Support · IRC Operator"
            bio="Developer, Public Relations and Web Support for NationCHAT, and an IRC Operator on the network - the Grandmaster Ninja."
            facts={[
                { label: "In Real Life", value: "Leonardo" },
                { label: "Location", value: "Romania" },
                { label: "Website", value: "localhost.so", href: "https://localhost.so", linkText: "localhost.so" },
                { label: "Position", value: "Developer, Public Relations & Web Support, IRC Operator" },
            ]}
        />
    );
}
