import { guideArticles } from './guides';
import { legacyArticles } from './legacy';

// Inline text inside a block: plain text, or a formatted/linked span.
export type Inline = string | { text: string; href?: string; strong?: boolean; em?: boolean; code?: boolean };

// Structured rich content (used by posts migrated from WordPress). Kept as
// data rather than HTML so nothing is ever injected with innerHTML.
export type Block =
    | { kind: 'p' | 'h' | 'pre'; content: Inline[] }
    | { kind: 'ul' | 'ol'; items: Inline[][] }
    | { kind: 'img'; src: string; alt: string };

export interface Article {
    slug: string;
    title: string;
    date: string;
    tag: string;
    tagColor: string;
    excerpt: string;
    gradient: string;
    /** Shown as "Updated …" when it differs from the publish date. */
    updated?: string;
    /** Plain paragraphs. */
    body?: string[];
    /** Rich content; rendered instead of body when present. */
    blocks?: Block[];
    /** Migrated from the original site's news archive. */
    archived?: boolean;
}

const currentArticles: Article[] = [
    {
        slug: 'modern-irc-client-setup-guide',
        title: 'The Complete Modern IRC Client Setup Guide for Windows, Mac, Android, iOS and Linux',
        date: 'Oct 18, 2026',
        tag: 'GUIDE',
        tagColor: '#06b6d4',
        gradient: 'linear-gradient(135deg,#06b6d4,#0284c7)',
        excerpt: 'Connect to NationCHAT from any device. Complete setup instructions for AdiIRC, mIRC, Revolution IRC, Palaver, Textual, and terminal clients with SSL on port 6697.',
        blocks: [
            {
                kind: 'p',
                content: [
                    'Whether you are joining IRC for the first time or looking for the cleanest app on your phone, connecting to NationCHAT is fast and simple. While our browser-based ',
                    { text: 'Webchat', href: '/webchat' },
                    ' lets you chat instantly without installing anything, native IRC clients give you powerful keyboard shortcuts, custom themes, native system notifications, and multi-network management.',
                ],
            },
            {
                kind: 'h',
                content: ['Core Network Connection Details'],
            },
            {
                kind: 'p',
                content: [
                    'Before configuring your client, keep these universal connection parameters handy:',
                ],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { strong: true, text: 'Network Name: ' },
                        'NationCHAT',
                    ],
                    [
                        { strong: true, text: 'Primary Server: ' },
                        { code: true, text: 'irc.nationchat.org' },
                        ' (Global round-robin router)',
                    ],
                    [
                        { strong: true, text: 'IPv6 Server: ' },
                        { code: true, text: 'irc6.nationchat.org' },
                        ' (For native IPv6 connections)',
                    ],
                    [
                        { strong: true, text: 'Secure Port: ' },
                        { code: true, text: '6697' },
                        ' (SSL / TLS enabled, strongly recommended)',
                    ],
                    [
                        { strong: true, text: 'Standard Port: ' },
                        { code: true, text: '6667' },
                        ' (Plaintext fallback only, use if a firewall blocks 6697)',
                    ],
                    [
                        { strong: true, text: 'Encoding: ' },
                        'UTF-8',
                    ],
                    [
                        { strong: true, text: 'Authentication Notice: ' },
                        'NationCHAT uses GNUWorld (X) services. If your client asks to enable SASL authentication, turn SASL OFF to avoid connection stalls. You will log in via X once connected.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Windows Setup: AdiIRC and mIRC'],
            },
            {
                kind: 'p',
                content: [
                    { strong: true, text: 'AdiIRC (Recommended): ' },
                    'Modern, completely free, lightweight, and actively maintained. Here is how to connect:',
                ],
            },
            {
                kind: 'ol',
                items: [
                    ['Open AdiIRC, press the Serverlist icon (or press Alt+S), and click Add.'],
                    ['Description: NationCHAT'],
                    ['Server: irc.nationchat.org'],
                    ['Port: 6697 and ensure the SSL checkbox is ticked.'],
                    ['Enter your chosen Nickname, click Save, and double-click the server to connect.'],
                ],
            },
            {
                kind: 'p',
                content: [
                    { strong: true, text: 'mIRC (The Classic): ' },
                    'You can connect in mIRC instantly with a single command in your status window: ',
                    { code: true, text: '/server irc.nationchat.org +6697 -j #NationCHAT' },
                    '. Alternatively, go to Tools -> Options -> Connect -> Servers, click Add, type irc.nationchat.org into the IRC Server field, put +6697 in Ports (the plus sign enables SSL), and hit Connect.',
                ],
            },
            {
                kind: 'h',
                content: ['Android Setup: Revolution IRC'],
            },
            {
                kind: 'p',
                content: [
                    'Mobile operating systems aggressively sleep background apps to preserve battery. Revolution IRC is the top open-source Android client that handles IRC reconnects cleanly:',
                ],
            },
            {
                kind: 'ol',
                items: [
                    ['Install Revolution IRC from Google Play or F-Droid, open it, and tap the + button.'],
                    ['Label: NationCHAT'],
                    ['Server address: irc.nationchat.org'],
                    ['Port: 6697 and toggle the SSL switch ON.'],
                    ['Enter your Nickname, tap Save, and tap the network card to connect.'],
                ],
            },
            {
                kind: 'p',
                content: [
                    'Tip: To keep receiving messages when your screen is locked without keeping your phone radio awake, check out our ',
                    { text: 'Free 24/7 ZNC Bouncer Guide', href: '/news/znc-bouncer-guide-24-7' },
                    '.',
                ],
            },
            {
                kind: 'h',
                content: ['iOS and macOS Setup: Palaver and Textual'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { strong: true, text: 'iOS (iPhone / iPad): ' },
                        'Palaver is fast and beautifully designed for touch screens. Tap Add Network -> Custom Network, enter irc.nationchat.org, port 6697, enable TLS, set your nickname, and connect. Mutter is another solid free alternative.',
                    ],
                    [
                        { strong: true, text: 'macOS: ' },
                        'Textual delivers a native macOS experience with dark mode, customizable CSS themes, and trackpad gestures. In Textual, click Server -> Add Server, enter irc.nationchat.org on port 6697, and check "Connect using SSL".',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Linux and Terminal Power Users: WeeChat and Irssi'],
            },
            {
                kind: 'p',
                content: [
                    'For keyboard-driven speed in your terminal, here are the copy-paste configurations:',
                ],
            },
            {
                kind: 'p',
                content: [{ strong: true, text: 'WeeChat:' }],
            },
            {
                kind: 'pre',
                content: [
                    '/server add nationchat irc.nationchat.org/6697 -tls -autoconnect\n/set irc.server.nationchat.autojoin "#NationCHAT"\n/connect nationchat',
                ],
            },
            {
                kind: 'p',
                content: [{ strong: true, text: 'Irssi:' }],
            },
            {
                kind: 'pre',
                content: [
                    '/network add -autoconnect NationCHAT\n/server add -auto -net NationCHAT -tls irc.nationchat.org 6697\n/channel add -auto #NationCHAT NationCHAT\n/connect NationCHAT',
                ],
            },
            {
                kind: 'p',
                content: [
                    '(Note: If using an older build of WeeChat or Irssi, you can use -ssl in place of -tls).',
                ],
            },
            {
                kind: 'h',
                content: ['Do This First: Create Your Username on GNUWorld X'],
            },
            {
                kind: 'p',
                content: [
                    'NationCHAT is a GNUWorld CService network. Unlike networks where you register individual nicknames with NickServ, NationCHAT lets you register a permanent ',
                    { strong: true, text: 'Username' },
                    ' with X that you can log into from any nickname:',
                ],
            },
            {
                kind: 'ol',
                items: [
                    [
                        'To begin registration directly from chat, type: ',
                        { code: true, text: '/msg X hello' },
                        ' in your client, or visit our ',
                        { text: 'Account Registration Portal', href: '/account/register' },
                        '.',
                    ],
                    [
                        'Once registered, you can log in during each session with: ',
                        { code: true, text: '/msg x@channels.nationchat.org login your_username your_password' },
                        '.',
                    ],
                    [
                        'To log in automatically whenever you connect, add this command to your client auto-perform list.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Troubleshooting in 60 Seconds'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { strong: true, text: 'Stuck at "Connecting..."? ' },
                        'Double check that SASL is turned OFF in your client settings. NationCHAT does not use SASL, and failed attempts can pause connections.',
                    ],
                    [
                        { strong: true, text: 'Connection timed out? ' },
                        'If port 6697 is blocked by your local firewall or public WiFi, try plaintext port 6667, or hop directly into our browser ',
                        { text: 'Webchat', href: '/webchat' },
                        '.',
                    ],
                    [
                        { strong: true, text: 'Nickname already in use? ' },
                        'Type /nick YourNewNick and press enter. You can still log into your registered X username regardless of your current nickname.',
                    ],
                    [
                        { strong: true, text: 'Want to stay online 24/7? ' },
                        'Read our ',
                        { text: 'Free ZNC Bouncer Guide', href: '/news/znc-bouncer-guide-24-7' },
                        ' or join ',
                        { code: true, text: '#NationBNC' },
                        ' to request a dedicated cloud bouncer.',
                    ],
                ],
            },
            {
                kind: 'p',
                content: [
                    'Have questions or want to say hello? Jump into ',
                    { text: '#NationCHAT', href: '/webchat' },
                    ' or ask our crew in ',
                    { text: '#help', href: '/help' },
                    '. The place where fun begins is waiting for you!',
                ],
            },
        ],
    },
    {
        slug: 'znc-bouncer-guide-24-7',
        title: 'How to Stay Connected 24/7 with a Free NationCHAT ZNC Bouncer',
        date: 'Oct 18, 2026',
        tag: 'GUIDE',
        tagColor: '#f59e0b',
        gradient: 'linear-gradient(135deg,#f59e0b,#b45309)',
        excerpt: 'Never miss a message on IRC again. Learn how a ZNC bouncer keeps your nickname online 24/7, saves channel scrollback, and seamlessly syncs across mobile and desktop.',
        blocks: [
            {
                kind: 'p',
                content: [
                    'Have you ever closed your laptop or locked your phone screen, only to realize you dropped off IRC and missed an entire conversation? Traditional IRC connections drop as soon as your app closes or your internet flickers. That is where an IRC Bouncer, commonly known as a BNC, comes in.',
                ],
            },
            {
                kind: 'h',
                content: ['What Is a BNC and Why Is It Essential?'],
            },
            {
                kind: 'p',
                content: [
                    'A BNC acts as your personal proxy server sitting permanently connected to NationCHAT in the cloud. Instead of connecting your phone or desktop directly to the IRC network, you connect to your BNC. The bouncer stays online around the clock, holds your registered nickname, and collects all channel messages while you are away.',
                ],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { strong: true, text: '24/7 Presence: ' },
                        'Your nickname stays in your favorite channels even when your phone or laptop is completely powered off.',
                    ],
                    [
                        { strong: true, text: 'Scrollback Buffers: ' },
                        'When you reconnect, your bouncer automatically replays the messages you missed while away.',
                    ],
                    [
                        { strong: true, text: 'Seamless Multi-Device Sync: ' },
                        'Connect simultaneously from your phone on the move and your desktop at home without getting nick-collision disconnects.',
                    ],
                    [
                        { strong: true, text: 'Privacy Protection: ' },
                        'Your real home or mobile IP address is shielded from other channel users, who only see the bouncer hostmask.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['How to Request Your Free BNC on NationCHAT'],
            },
            {
                kind: 'p',
                content: [
                    'NationCHAT provides high-performance ZNC bouncer accounts free of charge to all active community members. You can get started in two quick ways:',
                ],
            },
            {
                kind: 'ol',
                items: [
                    [
                        { strong: true, text: 'Via Web: ' },
                        'Head to our ',
                        { text: 'BNC Request Portal', href: '/request/bnc' },
                        ' and submit your registered nickname, email, and preferred bouncer username.',
                    ],
                    [
                        { strong: true, text: 'Via IRC: ' },
                        'Join ',
                        { code: true, text: '#NationBNC' },
                        ' on any NationCHAT server and ask a BNC team member for assistance.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Configuring Your IRC Client to Connect'],
            },
            {
                kind: 'p',
                content: [
                    'Once your account is created, you will receive your credentials. Enter these standard connection parameters into your favorite client:',
                ],
            },
            {
                kind: 'pre',
                content: [
                    'Host: bnc.nationchat.org\nPort: 6697 (SSL / TLS enabled)\nServer Password: your_znc_username/nationchat:your_znc_password',
                ],
            },
            {
                kind: 'p',
                content: [
                    'Notice the server password format. Putting ',
                    { code: true, text: 'username/network:password' },
                    ' tells ZNC which account and network buffer to attach to. Make sure to use your ZNC account password here, which is separate from your GNUWorld X password.',
                ],
            },
            {
                kind: 'h',
                content: ['Recommended Modern Clients for Every Device'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { strong: true, text: 'Windows: ' },
                        'AdiIRC (free, modern, lightweight, with native SSL support) or mIRC.',
                    ],
                    [
                        { strong: true, text: 'Android: ' },
                        'Revolution IRC (open source, battery-friendly, and handles ZNC playback buffers flawlessly).',
                    ],
                    [
                        { strong: true, text: 'iOS / macOS: ' },
                        'Palaver or Mutter on iPhone/iPad; Textual on macOS.',
                    ],
                    [
                        { strong: true, text: 'Linux / Terminal: ' },
                        'WeeChat or Irssi for terminal enthusiasts; The Lounge for self-hosted web clients.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Automating Your GNUWorld X Login'],
            },
            {
                kind: 'p',
                content: [
                    'To have your bouncer automatically authenticate with X whenever it connects to the network, add an auto-perform command right from your IRC client:',
                ],
            },
            {
                kind: 'pre',
                content: [
                    '/msg *perform add /msg X login your_x_username your_x_password',
                ],
            },
            {
                kind: 'p',
                content: [
                    'ZNC will execute this login line automatically every time it links to the IRC server.',
                ],
            },
            {
                kind: 'h',
                content: ['Helpful ZNC Commands'],
            },
            {
                kind: 'p',
                content: [
                    'You can manage your bouncer at any time right from your IRC client by sending messages to ',
                    { code: true, text: '*status' },
                    ':',
                ],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { code: true, text: '/msg *status listnetworks' },
                        ' (Shows your configured IRC networks and current link state)',
                    ],
                    [
                        { code: true, text: '/msg *status AddBuffer #channel 50' },
                        ' (Configures a 50 line scrollback buffer for a specific channel)',
                    ],
                    [
                        { code: true, text: '/msg *status ListBuffers' },
                        ' (Lists all currently configured channel buffers)',
                    ],
                    [
                        { code: true, text: '/msg *status ClearBuffer #channel' },
                        ' (Clears stored backlog for a specific channel)',
                    ],
                    [
                        { code: true, text: '/msg *status help' },
                        ' (Displays the full list of available ZNC management commands)',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Quick Troubleshooting FAQ'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { strong: true, text: 'Password Incorrect error: ' },
                        'Ensure you included your bouncer username, the slash, the network name, and the colon delimiter: username/nationchat:password.',
                    ],
                    [
                        { strong: true, text: 'SSL Connection failure: ' },
                        'Verify that SSL/TLS is checked in your client settings and you are connecting to port 6697.',
                    ],
                    [
                        { strong: true, text: 'Need a hand? ' },
                        'Hop into ',
                        { text: '#help', href: '/help' },
                        ' or ',
                        { text: '#NationBNC', href: '/request/bnc' },
                        ' on the network, and our staff will gladly walk you through the setup.',
                    ],
                ],
            },
        ],
    },
    {
        slug: 'new-website-2026',
        title: 'Welcome to the New NationCHAT Website',
        date: 'Feb 12, 2026',
        tag: 'SITE',
        tagColor: '#22c55e',
        gradient: 'linear-gradient(135deg,#22c55e,#065f46)',
        excerpt: 'The place where fun begins has a brand new home - faster, modern, and fully responsive.',
        body: [
            'We rebuilt our website from the ground up: faster loading, a gorgeous new design, and a webchat that works right in your browser.',
            'Explore the new Webchat, the Webchat Generator to embed chat on your own site, and the live server map.',
        ],
    },
    {
        slug: 'ipv6-rollout',
        title: 'Network Upgrade Complete: Full IPv6 Rollout',
        date: 'Jan 28, 2026',
        tag: 'UPDATE',
        tagColor: '#a855f7',
        gradient: 'linear-gradient(135deg,#a855f7,#6366f1)',
        excerpt: 'Native IPv6 support is live across all EU and US server nodes, improving connection stability.',
        body: [
            'We have successfully enabled native IPv6 support across all EU and US server nodes. Connection stability has been improved significantly.',
            'IPv6 users can now connect to irc6, newyork6, sanjose6, and nuremberg6 nationchat.org without any tunnel or workaround. Existing v4 users see no change.',
        ],
    },
    {
        slug: 'scavenger-hunt-2026',
        title: 'Global Scavenger Hunt 2026 - This Weekend',
        date: 'Jan 20, 2026',
        tag: 'EVENT',
        tagColor: '#06b6d4',
        gradient: 'linear-gradient(135deg,#06b6d4,#1d4ed8)',
        excerpt: 'Join the annual #Hunt event. Prizes include exclusive vhosts and ZNC accounts.',
        body: [
            'This weekend we are hosting the annual Global Scavenger Hunt in #Hunt. Clues are hidden across various channels.',
            'Prizes include exclusive custom vhosts and premium ZNC bouncer accounts. All are welcome - bring your friends!',
        ],
    },
    {
        slug: 'security-audit-2026',
        title: 'Annual Security Audit Underway',
        date: 'Jan 15, 2026',
        tag: 'SECURITY',
        tagColor: '#ec4899',
        gradient: 'linear-gradient(135deg,#ec4899,#9f1239)',
        excerpt: 'Yearly audit of oper privileges and services. No downtime expected.',
        body: [
            'We are conducting our yearly audit of all oper privileges and network services to keep NationCHAT safe.',
            'All changes are configuration-level. No downtime is expected during the audit window.',
        ],
    },
    {
        slug: 'bnc-online',
        title: 'Bouncer (BNC) Service Back Online',
        date: 'Jan 05, 2026',
        tag: 'STATUS',
        tagColor: '#facc15',
        gradient: 'linear-gradient(135deg,#facc15,#92400e)',
        excerpt: 'The NationCHAT BNC proxy fleet is fully operational again after maintenance.',
        body: [
            'Our free ZNC bouncer fleet has completed scheduled maintenance and is fully operational.',
            'Keep your nick alive 24/7 - request your BNC account in #NationBNC.',
        ],
    },
];

// Newest first: evergreen guides, current announcements, then the 2014 to 2016 archive.
export const articles: Article[] = [...guideArticles, ...currentArticles, ...legacyArticles];
