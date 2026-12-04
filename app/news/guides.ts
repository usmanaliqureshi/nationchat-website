import type { Article } from './data';

/**
 * Evergreen guides written for the 2026 site. Kept in a separate module so
 * announcements and the WordPress archive stay easy to scan.
 */
export const guideArticles: Article[] = [
    {
        slug: 'what-is-irc-beginners-guide',
        title: "What Is IRC? A Complete Beginner's Guide to Internet Relay Chat",
        date: 'Oct 20, 2026',
        tag: 'GUIDE',
        tagColor: '#06b6d4',
        gradient: 'linear-gradient(135deg,#0f766e,#134e4a)',
        excerpt:
            'IRC is the original real-time chat network: open, lightweight and built for communities. Here is how it works, why it is still useful in 2026, and how to join in about a minute.',
        blocks: [
            {
                kind: 'p',
                content: [
                    'IRC (Internet Relay Chat) is one of the oldest chat protocols still in daily use. It predates the modern web, yet the idea behind it is simple: connect to a server, join a channel, and talk in real time. No feed, no algorithm, and no app store required.',
                ],
            },
            {
                kind: 'h',
                content: ['What is IRC?'],
            },
            {
                kind: 'p',
                content: [
                    'IRC is an open text protocol for real-time group chat. It was created in 1988 by Jarkko Oikarinen and has been maintained and extended by an open community ever since. Anyone can run a server, write a client, or start a network.',
                ],
            },
            {
                kind: 'p',
                content: [
                    'A ',
                    { text: 'network', strong: true },
                    ' is a group of servers that share the same users and channels. NationCHAT is one network, with servers in North America and Europe. You connect to a single server and see the same channels as everyone else on the network.',
                ],
            },
            {
                kind: 'h',
                content: ['How IRC is put together'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'Client.', strong: true },
                        ' The app you type in: a desktop program such as AdiIRC or Textual, a mobile app, or a browser client like ',
                        { text: 'NationCHAT WebChat', href: '/webchat' },
                        '.',
                    ],
                    [
                        { text: 'Server.', strong: true },
                        ' A machine that accepts connections and routes messages. NationCHAT runs a global server mesh so you can connect to the node closest to you.',
                    ],
                    [
                        { text: 'Network.', strong: true },
                        ' Servers linked together so that a channel is the same room no matter which server you used to join it.',
                    ],
                    [
                        { text: 'Channel.', strong: true },
                        ' A named room that starts with #, such as ',
                        { text: '#NationCHAT', code: true },
                        ' or ',
                        { text: '#help', code: true },
                        '.',
                    ],
                    [
                        { text: 'Nickname.', strong: true },
                        ' Your display name on the network. On NationCHAT, nicknames are not registered. Anyone can use a free nick. Your account is a separate username.',
                    ],
                    [
                        { text: 'Services.', strong: true },
                        ' The network bot that manages accounts and channels. NationCHAT uses GNUWorld services, and the bot is called ',
                        { text: 'X', code: true },
                        '.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Why people still choose IRC in 2026'],
            },
            {
                kind: 'p',
                content: [
                    'Modern chat apps are convenient, but they are also large, closed products. IRC takes the opposite approach: a small open protocol that any client can implement and any community can host.',
                ],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'It is open.', strong: true },
                        ' The protocol is documented and implementable by anyone. You are not locked into one company’s app or account system.',
                    ],
                    [
                        { text: 'It is lightweight.', strong: true },
                        ' IRC uses very little bandwidth. It works on old hardware, slow connections and low-power devices.',
                    ],
                    [
                        { text: 'Communities own their spaces.', strong: true },
                        ' A channel belongs to the people who run it, not to an advertising platform. Channel access lists and topics are managed by the channel’s own operators.',
                    ],
                    [
                        { text: 'Bots and automation are first-class.', strong: true },
                        ' From IdleRPG to moderation tools, IRC has decades of bot culture. NationCHAT provides free bouncers and a bot request process.',
                    ],
                    [
                        { text: 'It is quiet.', strong: true },
                        ' There is no algorithmic feed trying to keep you scrolling. You join the rooms you care about and read them at your own pace.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['IRC vs Discord, Telegram and Matrix'],
            },
            {
                kind: 'p',
                content: [
                    'These tools solve different problems, and many people use more than one. A short, honest comparison:',
                ],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'Discord', strong: true },
                        ' is polished and voice-first, with a huge app ecosystem. It is a single company’s platform, and large communities depend on its policies and pricing.',
                    ],
                    [
                        { text: 'Telegram', strong: true },
                        ' is cloud-based and mobile-friendly, with large public channels. It is also centralised, and its feature set is defined by one company.',
                    ],
                    [
                        { text: 'Matrix', strong: true },
                        ' is an open, federated protocol with modern features such as end-to-end encryption. It is more complex to run than IRC.',
                    ],
                    [
                        { text: 'IRC', strong: true },
                        ' is the simplest and most portable option. It is text-first, easy to script, and has no single owner. If you want a lightweight community room that works everywhere, IRC is still excellent.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['The vocabulary you will see'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'Op (+o).', strong: true },
                        ' A channel operator. Ops can change the topic, kick or ban users, and manage access.',
                    ],
                    [
                        { text: 'Voice (+v).', strong: true },
                        ' Permission to speak in a moderated (+m) channel. Regular users can read but not talk until they are voiced.',
                    ],
                    [
                        { text: 'Topic.', strong: true },
                        ' The short description at the top of a channel. It usually explains what the channel is for and links to its rules.',
                    ],
                    [
                        { text: 'Ban.', strong: true },
                        ' A rule that blocks a nick or hostmask from joining or speaking. Bans are managed by channel ops.',
                    ],
                    [
                        { text: 'vhost.', strong: true },
                        ' A virtual host that hides your real IP address. NationCHAT supports a free username-based cloak and custom vhosts on request.',
                    ],
                    [
                        { text: 'Bouncer (BNC).', strong: true },
                        ' A service that keeps your IRC session online while your device is off, so you do not miss messages.',
                    ],
                    [
                        { text: 'Services.', strong: true },
                        ' The account and channel management bot. On NationCHAT this is X, covered in the ',
                        { text: 'X command reference', href: '/help/x-commands' },
                        '.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Join NationCHAT in about a minute'],
            },
            {
                kind: 'ol',
                items: [
                    [
                        'Open ',
                        { text: 'NationCHAT WebChat', href: '/webchat' },
                        ' in your browser, or install a client from our ',
                        { text: 'setup guide', href: '/news/modern-irc-client-setup-guide' },
                        '.',
                    ],
                    ['Pick any nickname that is not already in use. You can join as a guest.'],
                    [
                        'If your client asks for connection details, use ',
                        { text: 'irc.nationchat.org', code: true },
                        ' on port ',
                        { text: '6697', code: true },
                        ' with SSL/TLS. Port ',
                        { text: '6667', code: true },
                        ' is available for plain text, but TLS is recommended.',
                    ],
                    [
                        'Join ',
                        { text: '#NationCHAT', code: true },
                        ' to say hello, or ',
                        { text: '#help', code: true },
                        ' if you need a hand.',
                    ],
                    [
                        'Say hello. If nobody answers immediately, stay a little while. IRC is conversational, not instant support.',
                    ],
                ],
            },
            {
                kind: 'p',
                content: [
                    'That is enough to start chatting. When you want to keep your identity, register a username with X. It is free and takes a couple of minutes: ',
                    { text: 'How to register your username with X', href: '/news/register-username-with-x' },
                    '.',
                ],
            },
            {
                kind: 'h',
                content: ['A few unwritten rules'],
            },
            {
                kind: 'ul',
                items: [
                    ['Ask questions in the right channel. #help is for support; #NationCHAT is for general chat.'],
                    ['Do not repeat the same question every few seconds. Wait for someone to reply.'],
                    ['Do not send unsolicited private messages to strangers.'],
                    ['Never paste passwords, API keys or personal details into a channel.'],
                    ['Respect the channel topic. If it says a room is for a specific topic, keep it on topic.'],
                    ['Ops are volunteers. A kick or ban is not a debate, but you can ask politely in #help if you think it was a mistake.'],
                ],
            },
            {
                kind: 'h',
                content: ['Where to go next'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'Set up a desktop or mobile client', href: '/news/modern-irc-client-setup-guide' },
                        ': step-by-step instructions for Windows, macOS, Linux, Android and iOS.',
                    ],
                    [
                        { text: 'Register your username with X', href: '/news/register-username-with-x' },
                        ': keep your identity and unlock registered-only channels.',
                    ],
                    [
                        { text: 'Register your own channel', href: '/news/register-irc-channel-with-x' },
                        ': add the X bot and manage access levels.',
                    ],
                    [
                        { text: 'Browse the server list', href: '/servers' },
                        ': see the current NationCHAT nodes and connection details.',
                    ],
                    [
                        { text: 'Read the help pages', href: '/help' },
                        ': commands, modes, bots and frequently asked questions.',
                    ],
                ],
            },
        ],
    },
    {
        slug: 'register-username-with-x',
        title: 'How to Register Your Username with X on NationCHAT',
        date: 'Oct 20, 2026',
        tag: 'GUIDE',
        tagColor: '#06b6d4',
        gradient: 'linear-gradient(135deg,#0284c7,#1e3a8a)',
        excerpt:
            'NationCHAT does not register nicknames: it registers usernames. Here is how to create your X account, log in on every device, and keep it secure.',
        blocks: [
            {
                kind: 'p',
                content: [
                    'If you have used other IRC networks, you may expect a NickServ command that reserves your nickname. NationCHAT works differently. There is no nickname registration. Instead, you create a ',
                    { text: 'username', strong: true },
                    ' with the network’s services bot, X.',
                ],
            },
            {
                kind: 'h',
                content: ['Nickname vs username: the important difference'],
            },
            {
                kind: 'p',
                content: [
                    'Your nickname is the display name other people see. It is temporary: when you disconnect, it becomes available again, and anyone can use any free nick.',
                ],
            },
            {
                kind: 'p',
                content: [
                    'Your username is your account. It is what you log in with, what appears in channel access lists, and what lets you register a channel. A username can be different from your nickname, and you can change nicknames freely without losing your account.',
                ],
            },
            {
                kind: 'p',
                content: [
                    'This is also why you will not find NickServ or ChanServ here. Both jobs are handled by X, the GNUWorld services bot.',
                ],
            },
            {
                kind: 'h',
                content: ['What you need before you start'],
            },
            {
                kind: 'ul',
                items: [
                    ['A nickname you want to use while registering. Any free nick works.'],
                    ['An email address. It is used for account recovery and service notices, not for public display.'],
                    ['A strong, unique password. Do not reuse a password from another site.'],
                    ['A connection to NationCHAT: WebChat in the browser, or any IRC client.'],
                ],
            },
            {
                kind: 'h',
                content: ['Option 1: create your username in chat'],
            },
            {
                kind: 'p',
                content: [
                    'The quickest route is to ask X to start the process. Connect to the network, pick your nickname, then open a private message to X:',
                ],
            },
            {
                kind: 'pre',
                content: ['/msg X hello'],
            },
            {
                kind: 'p',
                content: [
                    'X replies with the steps it needs. Follow the prompts, choose a username and password, and provide your email address. Read each reply carefully. X confirms what it has created and what to do next.',
                ],
            },
            {
                kind: 'p',
                content: [
                    'If you prefer a web form, open the ',
                    { text: 'registration page', href: '/account/register' },
                    ' or the services site at ',
                    { text: 'services.nationchat.org', href: 'https://services.nationchat.org' },
                    '. The account you create there is the same username you use on IRC.',
                ],
            },
            {
                kind: 'h',
                content: ['Option 2: register on the Services website'],
            },
            {
                kind: 'p',
                content: [
                    'The Services site is useful if you want to fill in the form without typing commands, or if you are registering before you connect. Create the account with a username, password and email address, then log in from IRC as described below.',
                ],
            },
            {
                kind: 'p',
                content: [
                    'Whichever route you use, the username is the permanent part. Your nickname is not reserved by registering; it is just the name you happen to be using at the time.',
                ],
            },
            {
                kind: 'h',
                content: ['Log in every time you connect'],
            },
            {
                kind: 'p',
                content: [
                    'Creating the account is only half of it. On each new connection, authenticate with X so the network knows who you are:',
                ],
            },
            {
                kind: 'pre',
                content: ['/msg x@channels.nationchat.org login <username> <password>'],
            },
            {
                kind: 'p',
                content: [
                    'Replace ',
                    { text: '<username>', code: true },
                    ' and ',
                    { text: '<password>', code: true },
                    ' with your own details. Send the command from the server or status window, never from inside a channel, and never paste your password where other people can see it.',
                ],
            },
            {
                kind: 'p',
                content: [
                    'After logging in, you can hide your real host with ',
                    { text: '/mode YourNick +x', code: true },
                    '. Your host becomes ',
                    { text: 'username.users.nationchat.org', code: true },
                    ', which is the free cloak every registered user gets.',
                ],
            },
            {
                kind: 'h',
                content: ['What a username unlocks'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'Registered-only channels.', strong: true },
                        ' Channels with mode ',
                        { text: '+r', code: true },
                        ' only allow logged-in users to join. Without a username, you cannot enter them.',
                    ],
                    [
                        { text: 'Channel registration.', strong: true },
                        ' You need a username before X will register a channel to you.',
                    ],
                    [
                        { text: 'Access lists.', strong: true },
                        ' Channel owners grant permissions to usernames, not to nicknames. Your access follows your account, not your current nick.',
                    ],
                    [
                        { text: 'Host hiding and vhosts.', strong: true },
                        ' Log in, set ',
                        { text: '+x', code: true },
                        ', and request a custom vhost if you need one.',
                    ],
                    [
                        { text: 'Verification.', strong: true },
                        ' Anyone can check whether a nick is logged in with ',
                        { text: '/msg X verify <nick>', code: true },
                        '.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Common questions and fixes'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: '“That username is already registered.”', strong: true },
                        ' Choose a different username. If you believe the account is yours, use the recovery option on the Services site rather than creating a duplicate.',
                    ],
                    [
                        { text: '“I forgot my password.”', strong: true },
                        ' Use the password reset on ',
                        { text: 'services.nationchat.org', href: 'https://services.nationchat.org' },
                        '. Do not ask staff to send you a password in a channel.',
                    ],
                    [
                        { text: '“I am logged in, but a channel still rejects me.”', strong: true },
                        ' Check with ',
                        { text: '/msg X verify YourNick', code: true },
                        '. Some channels require a minimum access level as well as a login.',
                    ],
                    [
                        { text: '“Can I use a different nickname?”', strong: true },
                        ' Yes. Your username is independent of your nick. Log in with the same username and use whatever free nick you like.',
                    ],
                    [
                        { text: '“Can I use more than one device?”', strong: true },
                        ' By default, one login is allowed at a time. Accounts registered for at least a year can raise the limit to two or three logins on the Services site. Running two clients with the same account can cause one session to disconnect.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Keep your account safe'],
            },
            {
                kind: 'ul',
                items: [
                    ['Use a unique password that you do not use on any other service.'],
                    ['Never share your password with anyone, including someone claiming to be staff.'],
                    ['NationCHAT staff will not ask for your password in a channel or private message.'],
                    ['Be careful with links claiming to be the Services site. Type the address yourself or use the link on this page.'],
                    ['Log out on shared or public computers, and avoid saving passwords in a browser you do not control.'],
                ],
            },
            {
                kind: 'h',
                content: ['Next steps'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'Register and manage your own channel', href: '/news/register-irc-channel-with-x' },
                        ': the practical guide to X channel commands and access levels.',
                    ],
                    [
                        { text: 'Read the X command reference', href: '/help/x-commands' },
                        ': downloadable command lists in several languages.',
                    ],
                    [
                        { text: 'Browse the help FAQ', href: '/help/faq' },
                        ': short answers to the most common account and channel questions.',
                    ],
                    [
                        { text: 'Open WebChat', href: '/webchat' },
                        '. If you have not connected yet, this is the fastest way in.',
                    ],
                ],
            },
        ],
    },
    {
        slug: 'register-irc-channel-with-x',
        title: 'How to Register and Manage an IRC Channel with X',
        date: 'Oct 20, 2026',
        tag: 'GUIDE',
        tagColor: '#06b6d4',
        gradient: 'linear-gradient(135deg,#4d7c0f,#14532d)',
        excerpt:
            'Registering a channel gives it a permanent home, the X bot and a proper access list. This guide covers the commands, access levels and modes you will actually use.',
        blocks: [
            {
                kind: 'p',
                content: [
                    'An unregistered channel disappears when the last person leaves and anyone can take it over. Registering a channel with X gives it a stable home, automatic operator support and an access list that follows your registered users.',
                ],
            },
            {
                kind: 'p',
                content: [
                    'This guide assumes you already have a NationCHAT username. If you do not, start with ',
                    { text: 'How to register your username with X', href: '/news/register-username-with-x' },
                    '.',
                ],
            },
            {
                kind: 'h',
                content: ['Before you register a channel'],
            },
            {
                kind: 'ul',
                items: [
                    ['You are logged in to X with your username.'],
                    ['The channel exists and you have operator status (+o) in it.'],
                    ['The channel has a clear purpose and at least a few regulars. Services are intended for established channels, not placeholders.'],
                    ['You have read the network policy and the channel guidelines.'],
                ],
            },
            {
                kind: 'h',
                content: ['Register the channel'],
            },
            {
                kind: 'p',
                content: [
                    'Join the channel, make sure you are opped, then message X:',
                ],
            },
            {
                kind: 'pre',
                content: ['/msg X register #MyChannel'],
            },
            {
                kind: 'p',
                content: [
                    'Registration is instant. X joins the channel and begins enforcing the access list. You can also register from the Services site: log in, choose “Register A Channel”, and enter the channel name.',
                ],
            },
            {
                kind: 'p',
                content: [
                    'Use a channel name that starts with ',
                    { text: '#', code: true },
                    ' and contains no spaces. Short, descriptive names are easier to share than long ones.',
                ],
            },
            {
                kind: 'h',
                content: ['Check that it worked'],
            },
            {
                kind: 'p',
                content: [
                    'Two commands are worth knowing immediately. The first shows the channel’s registration details; the second lists every command X will accept from you in that channel:',
                ],
            },
            {
                kind: 'pre',
                content: ['/msg X chaninfo #MyChannel\n/msg X showcommands #MyChannel'],
            },
            {
                kind: 'p',
                content: [
                    'If X does not recognise the channel, check the spelling and make sure you were opped when you ran the register command. If X is not in the channel at all, the registration did not complete.',
                ],
            },
            {
                kind: 'h',
                content: ['Understand access levels'],
            },
            {
                kind: 'p',
                content: [
                    'X uses numbered access levels. The higher the number, the more control the user has:',
                ],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: '500: Channel Manager (Owner).', strong: true },
                        ' Full control. Can add or remove users up to level 499, change channel settings and manage topic options.',
                    ],
                    [
                        { text: '400-499: Op Manager.', strong: true },
                        ' Senior administrator. Can add or remove operators up to level 399, op or deop users, and manage bans.',
                    ],
                    [
                        { text: '100-399: Channel Operator.', strong: true },
                        ' Standard op. Receives operator status automatically on join and can unban users below their level.',
                    ],
                    [
                        { text: '50-99: Channel Voice.', strong: true },
                        ' Regular chatter or helper. Receives voice automatically on join, which matters in moderated (+m) channels.',
                    ],
                    [
                        { text: '0: No access.', strong: true },
                        ' A normal visitor with no special privileges.',
                    ],
                    [
                        { text: '-1: Automated kick/ban.', strong: true },
                        ' Blacklisted. X kicks and bans the user as soon as they enter.',
                    ],
                ],
            },
            {
                kind: 'p',
                content: [
                    'Keep level 500 for yourself and give 400 only to people you completely trust. Most moderators only need 100, and regulars who need to speak in a moderated channel only need 50.',
                ],
            },
            {
                kind: 'h',
                content: ['Add and remove moderators'],
            },
            {
                kind: 'p',
                content: [
                    'To grant access, use the username (not the nickname) and a level below your own:',
                ],
            },
            {
                kind: 'pre',
                content: ['/msg X adduser #MyChannel Friend 100\n/msg X remuser #MyChannel Friend'],
            },
            {
                kind: 'p',
                content: [
                    'You need access level 400 or higher to add or remove users. To see who currently has access, run:',
                ],
            },
            {
                kind: 'pre',
                content: ['/msg X access #MyChannel *'],
            },
            {
                kind: 'p',
                content: [
                    'Review the list occasionally. Remove inactive moderators, and never add someone just because they asked nicely. Access is a security decision.',
                ],
            },
            {
                kind: 'h',
                content: ['Daily channel commands'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'Op someone:', strong: true },
                        ' ',
                        { text: '/msg X op #MyChannel Nick', code: true },
                        '. Use it when a trusted regular needs temporary operator status.',
                    ],
                    [
                        { text: 'Voice someone:', strong: true },
                        ' ',
                        { text: '/msg X voice #MyChannel Nick', code: true },
                        '. Needed in moderated (+m) channels.',
                    ],
                    [
                        { text: 'Invite yourself:', strong: true },
                        ' ',
                        { text: '/msg X invite #MyChannel', code: true },
                        '. Works even when the channel is +i, +k or +l, provided you have level 100 or higher.',
                    ],
                    [
                        { text: 'Remove a ban:', strong: true },
                        ' ',
                        { text: '/msg X unban #MyChannel Nick', code: true },
                        '. You can unban users whose ban level is below your own.',
                    ],
                    [
                        { text: 'Check a user:', strong: true },
                        ' ',
                        { text: '/msg X verify Nick', code: true },
                        '. Shows whether the nick is logged in, with which username, and whether they are staff.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Protect the channel with modes'],
            },
            {
                kind: 'p',
                content: [
                    'Modes are the switches that control who can join and speak. A few are especially useful on a registered channel:',
                ],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: '+r: registered users only.', strong: true },
                        ' Only users logged in to X can join. This is the single most effective defence against drive-by abuse. Channel operators can still invite a guest in with ',
                        { text: '/invite Nick', code: true },
                        ' when needed.',
                    ],
                    [
                        { text: '+i: invite only.', strong: true },
                        ' Useful during a raid or for a private working channel, but it makes the channel hard to discover.',
                    ],
                    [
                        { text: '+k: channel key.', strong: true },
                        ' Adds a password to the channel. Share it privately, and change it if it leaks.',
                    ],
                    [
                        { text: '+m: moderated.', strong: true },
                        ' Only voiced users can speak. Combine it with level 50 access so regulars are voiced automatically.',
                    ],
                ],
            },
            {
                kind: 'pre',
                content: ['/mode #MyChannel +r'],
            },
            {
                kind: 'p',
                content: [
                    'Do not switch on every restriction at once. A channel that is +i, +k, +m and +r is difficult for new people to join and easy to forget how to manage. Start with +r, and add the others only when you have a reason.',
                ],
            },
            {
                kind: 'h',
                content: ['Channel etiquette and housekeeping'],
            },
            {
                kind: 'ul',
                items: [
                    ['Set a topic that explains what the channel is for and link to any rules.'],
                    ['Keep the access list short and current. Remove people who no longer need it.'],
                    ['Do not ban first and ask questions later. A quiet word in private usually works better.'],
                    ['Use #help for network support; do not turn a social channel into a support queue.'],
                    ['Do not share channel passwords or operator credentials in the channel.'],
                    ['If you hand over ownership, transfer it deliberately and update the access list at the same time.'],
                ],
            },
            {
                kind: 'h',
                content: ['Troubleshooting'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: '“X is not in my channel.”', strong: true },
                        ' The registration probably did not complete. Re-run ',
                        { text: '/msg X register #MyChannel', code: true },
                        ' while opped, then check ',
                        { text: '/msg X chaninfo #MyChannel', code: true },
                        '.',
                    ],
                    [
                        { text: '“adduser says I do not have permission.”', strong: true },
                        ' You need level 400 or higher, and you can only add users below your own level.',
                    ],
                    [
                        { text: '“I lost op after reconnecting.”', strong: true },
                        ' Make sure you are logged in to X, then check your access with ',
                        { text: '/msg X access #MyChannel *', code: true },
                        '. X restores op automatically for level 100 and above.',
                    ],
                    [
                        { text: '“Nobody can join my +r channel.”', strong: true },
                        ' They need to log in to X first. If you want to let a guest in, use ',
                        { text: '/invite Nick', code: true },
                        ' from inside the channel.',
                    ],
                    [
                        { text: '“I need help with a channel I do not own.”', strong: true },
                        ' Ask in ',
                        { text: '#help', code: true },
                        '. Channel disputes are handled by the community and, where necessary, the Abuse Team.',
                    ],
                ],
            },
            {
                kind: 'h',
                content: ['Next steps'],
            },
            {
                kind: 'ul',
                items: [
                    [
                        { text: 'Read the services guide', href: '/services' },
                        ': access levels, host cloaking, bouncers and the wider X feature set.',
                    ],
                    [
                        { text: 'Download the X command reference', href: '/help/x-commands' },
                        ': plain-text command lists in several languages.',
                    ],
                    [
                        { text: 'Browse channel modes', href: '/help/channel-modes' },
                        ': every mode, with examples.',
                    ],
                    [
                        { text: 'Open WebChat', href: '/webchat' },
                        ': register a channel from the browser if you prefer not to install a client.',
                    ],
                ],
            },
        ],
    },
];
