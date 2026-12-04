import { buildMetadata } from '../../lib/seo';
import PageHero from '../../components/PageHero';
import PageSection from '../../components/PageSection';
import PageCta from '../../components/PageCta';
import ReferenceEntry from '../../components/ReferenceEntry';
import Note from '../../components/Note';

export const metadata = buildMetadata({
    title: 'Channel Modes',
    description: 'NationCHAT channel modes - ban, invite-only, key, limit, moderated, operator, private, registered and more, with usage examples.',
    path: '/help/channel-modes',
});

const modes = [
    {
        mode: '+b',
        name: 'Ban',
        icon: 'fa-ban',
        accent: '#ef4444',
        usage: '/MODE #channel +b nick!ident@host',
        desc: 'This bans a specified user/address or users/addresses from the channel. Any user with a host mask matching this address will be denied entry to the channel. If the user is already in the channel and does not have op/voice status, the user will not be able to speak.',
        body: 'When a new NationCHAT fake host is banned (i.e. !@username.users.nationchat.org) that username is banned regardless of the user\u2019s host.',
    },
    {
        mode: '+D',
        name: 'Delayed Join Mode',
        icon: 'fa-clock',
        accent: '#3b82f6',
        usage: '/MODE #channel +D',
        desc: 'Joining users will not be shown until they are opped/voiced, change the topic or speak.',
        body: 'Note that hidden users will not be revealed when the mode is cleared. Hidden users can be seen with /NAMES -d #channel.',
    },
    {
        mode: '+d',
        name: 'Hidden Users Present',
        icon: 'fa-user-ninja',
        accent: '#f97316',
        usage: 'set by the server automatically',
        desc: 'This mode is set automatically by a server when channel mode +D is cleared and there are still users hidden in the channel. It can only be set or cleared by the server and is removed automatically when all users become visible.',
        body: 'Hidden users can be seen with /NAMES -d #channel.',
    },
    {
        mode: '+i',
        name: 'Invite Only',
        icon: 'fa-envelope',
        accent: '#06b6d4',
        usage: '/MODE #channel +i',
        desc: 'This prevents users from joining a channel until they are invited by a channel operator or by X (channel services bot).',
        body: 'You may invite users by typing /INVITE nickname #channel. Note that inviting a user bypasses possible bans set on him.',
    },
    {
        mode: '+k',
        name: "Key'ed (Passworded) Protected",
        icon: 'fa-key',
        accent: '#facc15',
        usage: '/MODE #channel +k <key>',
        desc: 'This mode sets a channel key/password. If set, only users who know the key will be able to join the channel. Note that users in the channel will be able to see the key/password, so do not set this while anyone you do not trust is still present in the channel.',
        body: 'To join a channel which has a key set, do /JOIN #channel key. To remove channel mode +k, use /MODE #channel -k key.',
    },
    {
        mode: '+l',
        name: 'Limited',
        icon: 'fa-users',
        accent: '#22c55e',
        usage: '/MODE #channel +l <limit>',
        desc: 'Only allows a certain number of people to join the channel. You can set the maximum number of people who may be in the channel at a time.',
        body: 'Once this number is reached no one else will be able to join and anyone trying to join will receive a message stating that the channel is full.',
    },
    {
        mode: '+m',
        name: 'Moderated',
        icon: 'fa-stop',
        accent: '#a855f7',
        usage: '/MODE #channel +m',
        desc: 'This mode moderates the channel, i.e. prevents users without voice or op status from sending messages to a channel. A user who is neither an op nor voiced would get a "Cannot send to channel" error message from the server if tries to type to the channel.',
        body: 'Also, only people with @ or v before their nicknames will be able to change their nicknames.',
    },
    {
        mode: '+n',
        name: 'No External Messages',
        icon: 'fa-ban',
        accent: '#ef4444',
        usage: '/MODE #channel +n',
        desc: 'This prevents users from externally messaging a channel. The users must be on the channel to message it.',
    },
    {
        mode: '+o',
        name: 'Channel Operator',
        icon: 'fa-user-gear',
        accent: '#06b6d4',
        usage: '/MODE #channel +o nickname',
        desc: 'Gives operator status to a user on a channel, allowing them to set or remove channel modes, kick/ban users, set the topic when channel mode +t is set and invite users into the channel.',
    },
    {
        mode: '+O',
        name: 'Opers Only',
        icon: 'fa-shield-halved',
        accent: '#ec4899',
        usage: '/MODE #channel +O',
        desc: 'Only IRC operators can join the channel. Users trying to join an oper only channel receive the following error message: "#channel :Cannot join channel (+O)".',
        body: 'An /INVITE cannot override this mode and only IRC operators can set or unset this mode.',
    },
    {
        mode: '+p',
        name: 'Private',
        icon: 'fa-eye-slash',
        accent: '#8b5cf6',
        usage: '/MODE #channel +p',
        desc: 'This mode denotes a private channel and prevents the users in the channel being viewed externally. The channel also does not appear in a /LIST or /WHOIS, however the topic can be viewed using the /TOPIC command.',
        body: '+p cannot be set at the same time as +s.',
    },
    {
        mode: '+R',
        name: 'Registered Channel',
        icon: 'fa-address-card',
        accent: '#22c55e',
        usage: 'set by services automatically',
        desc: 'This mode indicates a channel is registered and is a non user settable/changable mode.',
        body: 'Only services may set or unset this +R mode and not channel operators.',
    },
    {
        mode: '+r',
        name: 'Registered Users Only',
        icon: 'fa-user-check',
        accent: '#06b6d4',
        usage: '/MODE #channel +r',
        desc: 'This mode only allows users who are logged into X to join the channel (i.e. have a registered username). They will receive the message "Cannot join channel (+r): this channel requires authentication..." when they attempt to join when not registered.',
        body: 'If you\u2019re an operator, and you want a non-registered user to join your channel, you can "override" this mode with the /invite command. +r is a useful mode to set during flood attacks rather than +i (invite only).',
    },
    {
        mode: '+s',
        name: 'Secret',
        icon: 'fa-user-secret',
        accent: '#facc15',
        usage: '/MODE #channel +s',
        desc: 'This mode marks the channel as secret and prevents the users in the channel or the topic being viewed externally using /TOPIC. The channel also does not appear in a /LIST or /WHOIS.',
        body: '+s cannot be set at the same time as +p.',
    },
    {
        mode: '+t',
        name: 'Topic Lock',
        icon: 'fa-file-signature',
        accent: '#a855f7',
        usage: '/MODE #channel +t',
        desc: 'This mode prevents anyone from changing the topic unless they have (@) operator status. This mode is automatically set by the servers upon joining an empty channel.',
    },
    {
        mode: '+v',
        name: 'Voice',
        icon: 'fa-microphone',
        accent: '#22c55e',
        usage: '/MODE #channel +v nickname',
        desc: 'Gives voice status to a user on a channel, thus allowing them to speak when the channel is moderated.',
        body: 'Only channel operators (people with @ before their nickname) can add or remove voice.',
    },
    {
        mode: '+Z',
        name: 'TLS/SSL Only',
        icon: 'fa-lock',
        accent: '#06b6d4',
        usage: '/MODE #channel +Z',
        desc: 'This mode prevents users from joining your channel unless they are securely connected via SSL/TLS.',
        body: 'This mode cannot be set while non-SSL members are present. By default, channels are created with the flags +tnR.',
    },
];

export default function ChannelModesPage() {
    return (
        <main>
            <PageHero
                eyebrow="Channel flags"
                title="Channel modes."
                lede="Here is a list to help you learn about NationCHAT channel modes, who can join, who can speak, and how a channel presents itself to the rest of the network."
                meta={[
                    { label: 'Modes', value: `${modes.length}` },
                    { label: 'Defaults', value: '+tnR' },
                    { label: 'Who sets', value: 'Channel ops' },
                ]}
            />

            <PageSection
                eyebrow="Reference"
                title="Every flag, with usage."
                lede="Modes change with time, so check back to be sure you are up to date. Each card shows the exact command and the edge cases worth knowing."
            >
                <div className="mb-[30px]">
                    <Note>
                        Channel modes can only be modified by channel operators, those with a{' '}
                        <span className="font-mono text-[var(--ink)]">@</span> next to their nickname. All commands
                        must begin with a <span className="font-mono text-[var(--ink)]">/</span>. By default, channels
                        are created with the flags <span className="font-mono text-[var(--ink)]">+tnR</span>.
                    </Note>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                    {modes.map((m) => (
                        <ReferenceEntry
                            key={m.mode}
                            tag={m.mode}
                            title={m.name}
                            desc={m.desc}
                            note={m.body}
                            usage={m.usage}
                        />
                    ))}
                </div>
            </PageSection>

            <PageCta
                eyebrow="Help Team · #help"
                title="Not sure which mode to set?"
                lede="Describe what you are trying to stop (flooding, drive-by joins, unwanted messages) and #help will suggest the least disruptive flag."
                primaryHref="/webchat?channel=help"
                primaryLabel="Join #help"
                secondaryHref="/help"
                secondaryLabel="All help topics"
            />
        </main>
    );
}