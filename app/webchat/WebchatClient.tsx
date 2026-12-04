'use client';

import { useState, useRef, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useChatContext } from './context/ChatContext'
import { useTheme } from '../components/ThemeProvider'
import MessageContent from '../components/MessageContent'
import Logo from '../components/Logo'
import { nameMentioned } from './utils'

const POPULAR_EMOJIS = [
    '😀', '😂', '🤣', '😍', '🔥', '👍', '👎', '🎉',
    '✨', '🚀', '👀', '💯', '👏', '🙌', '🤝', '🥳',
    '💀', '🫡', '🤩', '⚡️', '☕️', '😎', '👋', '💪',
    '🍻', '🎈', '❤️', '💡', '🌟', '🎮'
];

export default function WebchatClient() {
    const [mounted, setMounted] = useState(false)
    const { theme, toggleTheme } = useTheme();
    const {
        isConnected, isConnecting, error,
        hadSession, connectionStatus,
        nick, setNick,
        connect, disconnect,
        activeChannel, setActiveChannel,
        channels, joinedChannels,
        ignores, toggleIgnore, listChannels, channelList,
        channelListStatus, whois, requestWhois,
        messages, sendMessage,
        changeNick, queryUser, joinChannel, partChannel
    } = useChatContext()

    const [inputMessage, setInputMessage] = useState('')
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const [showNickInput, setShowNickInput] = useState(true)

    // Context menu state (desktop right click)
    const [contextMenu, setContextMenu] = useState<{ visible: boolean, x: number, y: number, user: string | null }>({
        visible: false, x: 0, y: 0, user: null
    })

    // Premium & Mobile feature states
    const [showListModal, setShowListModal] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [searchOpen, setSearchOpen] = useState(false)
    const [soundEnabled, setSoundEnabled] = useState(false)
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
    const [mobileUsersOpen, setMobileUsersOpen] = useState(false)
    const [showTopicDrawer, setShowTopicDrawer] = useState(false)
    const [showEmojiPicker, setShowEmojiPicker] = useState(false)
    const [showQuickCommands, setShowQuickCommands] = useState(false)
    const [selectedMobileUser, setSelectedMobileUser] = useState<string | null>(null)
    const [copiedFeedback, setCopiedFeedback] = useState(false)
    const [quickJoinOpen, setQuickJoinOpen] = useState(false)
    const [quickJoinInput, setQuickJoinInput] = useState('')

    // Partition joined channels into Channels vs Queries (IRCCloud style)
    const channelBuffers = useMemo(() => {
        return joinedChannels.filter(c => c.startsWith('#') || c.startsWith('&'));
    }, [joinedChannels]);

    const queryBuffers = useMemo(() => {
        return joinedChannels.filter(c => c !== '*status' && !c.startsWith('#') && !c.startsWith('&'));
    }, [joinedChannels]);

    // Check if the current user is an operator in the active channel
    const isCurrentUserOp = useMemo(() => {
        if (!channels[activeChannel] || !nick) return false;
        const me = channels[activeChannel].users?.find(u => u.nick.toLowerCase() === nick.toLowerCase());
        return me ? me.modes.includes('o') : false;
    }, [channels, activeChannel, nick]);

    // Calculate unread count across other channels for mobile badge
    const totalUnreadCount = useMemo(() => {
        return Object.entries(channels).reduce((acc, [chan, data]) => {
            return chan !== activeChannel && data?.unread ? acc + data.unread : acc;
        }, 0);
    }, [channels, activeChannel]);

    // Who-is hover popup on the nicklist (Desktop)
    const [whoisHover, setWhoisHover] = useState<{ nick: string; x: number; y: number } | null>(null)
    const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const whoisCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    const clearWhoisCloseTimer = () => {
        if (whoisCloseTimerRef.current) { clearTimeout(whoisCloseTimerRef.current); whoisCloseTimerRef.current = null; }
    };

    const scheduleWhoisClose = () => {
        clearWhoisCloseTimer();
        whoisCloseTimerRef.current = setTimeout(() => {
            whoisCloseTimerRef.current = null;
            setWhoisHover(null);
        }, 350);
    };

    const startWhoisHover = (e: React.MouseEvent, targetNick: string) => {
        if (typeof window !== 'undefined' && window.innerWidth < 768) return;
        clearWhoisCloseTimer();
        const x = Math.min(e.clientX + 14, window.innerWidth - 340);
        const y = Math.min(e.clientY + 14, Math.max(8, window.innerHeight - 420));
        if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = setTimeout(() => {
            setWhoisHover({ nick: targetNick, x, y });
            requestWhois(targetNick);
        }, 400);
    };

    const stopWhoisHover = () => {
        clearWhoisCloseTimer();
        if (hoverTimerRef.current) { clearTimeout(hoverTimerRef.current); hoverTimerRef.current = null; }
        setWhoisHover(null);
    };

    const nickListHover = whoisHover && whois && whois.nick === whoisHover.nick ? whois : whoisHover ? { nick: whoisHover.nick, loading: true, data: null } : null;

    // Mobile user whois data
    const mobileUserWhoisData = selectedMobileUser && whois && whois.nick.toLowerCase() === selectedMobileUser.toLowerCase() ? whois : null;

    // Input Features State
    const [history, setHistory] = useState<string[]>([])
    const [historyIndex, setHistoryIndex] = useState(-1)
    const [showCommandMenu, setShowCommandMenu] = useState(false)
    const [commandSearchResults, setCommandSearchResults] = useState<{ cmd: string, desc: string }[]>([])
    const [selectedCmdIndex, setSelectedCmdIndex] = useState(0)

    const COMMANDS = [
        { cmd: '/join', desc: 'Join a channel (e.g. /join #NationCHAT)' },
        { cmd: '/part', desc: 'Leave current channel' },
        { cmd: '/nick', desc: 'Change nickname' },
        { cmd: '/msg', desc: 'Send private message' },
        { cmd: '/me', desc: 'Send action message' },
        { cmd: '/whois', desc: 'Get user info' },
        { cmd: '/topic', desc: 'Set or view channel topic' },
        { cmd: '/clear', desc: 'Clear chat history' },
        { cmd: '/mode', desc: 'Set mode' },
        { cmd: '/kick', desc: 'Kick user from channel' },
        { cmd: '/ban', desc: 'Ban user' },
    ];

    const [selectedServer, setSelectedServer] = useState(() => {
        const saved = typeof window !== 'undefined' ? localStorage.getItem('nationchat-server') : null;
        return saved || 'irc.nationchat.org';
    });

    useEffect(() => {
        try { localStorage.setItem('nationchat-server', selectedServer); } catch { /* noop */ }
    }, [selectedServer]);

    useEffect(() => {
        setMounted(true)
        setSoundEnabled(localStorage.getItem('nationchat-sound') === '1')
    }, [])

    useEffect(() => {
        if (hadSession && (isConnected || isConnecting)) setShowNickInput(false)
    }, [hadSession, isConnected, isConnecting])

    // Keyboard shortcuts
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault()
                setShowListModal(open => !open)
            } else if (e.key === 'Escape') {
                setShowListModal(false)
                setSearchOpen(false)
                setMobileSidebarOpen(false)
                setMobileUsersOpen(false)
                setShowTopicDrawer(false)
                setShowEmojiPicker(false)
                setShowQuickCommands(false)
                setSelectedMobileUser(null)
                clearWhoisCloseTimer()
                if (hoverTimerRef.current) { clearTimeout(hoverTimerRef.current); hoverTimerRef.current = null; }
                setWhoisHover(null)
                setContextMenu({ visible: false, x: 0, y: 0, user: null })
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [])

    const toggleSound = () => {
        const next = !soundEnabled
        setSoundEnabled(next)
        localStorage.setItem('nationchat-sound', next ? '1' : '0')
    }

    const joinChannelFromList = (name: string) => {
        joinChannel(name)
        setShowListModal(false)
    }

    const handleQuickJoin = (e: React.FormEvent) => {
        e.preventDefault();
        let target = quickJoinInput.trim();
        if (!target) return;
        if (!target.startsWith('#') && !target.startsWith('&')) {
            target = '#' + target;
        }
        joinChannel(target);
        setQuickJoinInput('');
        setQuickJoinOpen(false);
        setMobileSidebarOpen(false);
    };

    // Scroll to bottom on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, activeChannel])

    const handleConnect = (e: React.FormEvent) => {
        e.preventDefault()
        if (nick.trim()) {
            setShowNickInput(false)
            connect(selectedServer)
        }
    }

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault()
        if (inputMessage.trim()) {
            sendMessage(inputMessage)
            setHistory(prev => [inputMessage, ...prev].slice(0, 50))
            setHistoryIndex(-1)
            setInputMessage('')
            setShowCommandMenu(false)
            setShowEmojiPicker(false)
            setShowQuickCommands(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault()
            if (showCommandMenu) {
                setSelectedCmdIndex(prev => (prev > 0 ? prev - 1 : commandSearchResults.length - 1))
            } else {
                if (historyIndex < history.length - 1) {
                    const newIndex = historyIndex + 1
                    setHistoryIndex(newIndex)
                    setInputMessage(history[newIndex])
                }
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault()
            if (showCommandMenu) {
                setSelectedCmdIndex(prev => (prev < commandSearchResults.length - 1 ? prev + 1 : 0))
            } else {
                if (historyIndex > 0) {
                    const newIndex = historyIndex - 1
                    setHistoryIndex(newIndex)
                    setInputMessage(history[newIndex])
                } else if (historyIndex === 0) {
                    setHistoryIndex(-1)
                    setInputMessage('')
                }
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            if (showCommandMenu && commandSearchResults.length > 0) {
                setInputMessage(commandSearchResults[selectedCmdIndex].cmd + ' ');
                setShowCommandMenu(false);
            } else {
                const words = inputMessage.split(' ');
                const lastWord = words[words.length - 1];

                if (lastWord.startsWith('#')) {
                    const match = joinedChannels.find(c => c.startsWith(lastWord));
                    if (match) {
                        words[words.length - 1] = match + ' ';
                        setInputMessage(words.join(' '));
                    }
                } else if (channels[activeChannel]) {
                    const cleanWord = lastWord.replace(/[:,]/g, '');
                    const channelUsers = channels[activeChannel].users;
                    const matches = channelUsers.filter(u => u.nick.toLowerCase().startsWith(cleanWord.toLowerCase()));

                    if (matches.length > 0) {
                        const match = matches[0].nick;
                        words[words.length - 1] = match + (words.length === 1 ? ': ' : ' ');
                        setInputMessage(words.join(' '));
                    }
                }
            }
        } else if (e.key === 'Enter') {
            if (showCommandMenu && commandSearchResults.length > 0) {
                e.preventDefault();
                setInputMessage(commandSearchResults[selectedCmdIndex].cmd + ' ');
                setShowCommandMenu(false);
            }
        }
    }

    const handleInputHooks = (val: string) => {
        setInputMessage(val);

        if (val.startsWith('/')) {
            const search = val.toLowerCase();
            const matches = COMMANDS.filter(c => c.cmd.startsWith(search));
            setCommandSearchResults(matches);
            setShowCommandMenu(matches.length > 0);
            setSelectedCmdIndex(0);
        } else {
            setShowCommandMenu(false);
        }
    }

    const handleInsertEmoji = (emoji: string) => {
        setInputMessage(prev => prev + emoji);
        inputRef.current?.focus();
    };

    const handleSelectCommand = (cmd: string) => {
        setInputMessage(cmd + ' ');
        setShowQuickCommands(false);
        inputRef.current?.focus();
    };

    const handleUserRightClick = (e: React.MouseEvent, user: string) => {
        e.preventDefault()
        setContextMenu({
            visible: true,
            x: e.clientX,
            y: e.clientY,
            user
        })
    }

    const handleMobileUserClick = (targetNick: string) => {
        setSelectedMobileUser(targetNick);
        requestWhois(targetNick);
    };

    const copyNickToClipboard = (targetNick: string) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(targetNick);
            setCopiedFeedback(true);
            setTimeout(() => setCopiedFeedback(false), 2000);
        }
    };

    // Close context menu on click elsewhere
    useEffect(() => {
        const handleClick = () => {
            setContextMenu({ visible: false, x: 0, y: 0, user: null });
            clearWhoisCloseTimer();
            if (hoverTimerRef.current) { clearTimeout(hoverTimerRef.current); hoverTimerRef.current = null; }
            setWhoisHover(null);
        }
        window.addEventListener('click', handleClick)
        return () => {
            window.removeEventListener('click', handleClick)
            clearWhoisCloseTimer()
            if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current)
        }
    }, [])

    if (!mounted) return null

    // Login Screen
    if (showNickInput || (!isConnected && !isConnecting && !hadSession)) {
        return (
            <div className="min-h-[100dvh] bg-[var(--bg-main)] text-[var(--text-primary)] lg:grid lg:grid-cols-[1.02fr_1fr]">
                {/* Brand panel */}
                <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[var(--forest-ink)] px-12 py-12 xl:px-[64px] text-[#f3f1e9]">
                    <div
                        className="pointer-events-none absolute inset-0 opacity-[0.12]"
                        style={{ backgroundImage: 'radial-gradient(#f3f1e9 1px, transparent 1px)', backgroundSize: '22px 22px' }}
                    />
                    <Link href="/" className="relative flex items-center gap-3 w-fit">
                        <div className="w-11 h-11">
                            <Logo />
                        </div>
                        <span className="font-serif text-[30px] leading-none tracking-[-0.015em]">
                            <span className="font-medium">Nation</span><span className="font-bold">CHAT</span>
                        </span>
                    </Link>

                    <div className="relative max-w-[440px]">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a9c3b4]">WebChat</span>
                        <h1 className="font-serif text-[46px] xl:text-[54px] leading-[1.04] tracking-[-0.02em] mt-5">
                            Chat from your browser.{' '}
                            <span className="italic text-[#9fc0ae]">No install.</span>
                        </h1>
                        <p className="mt-6 text-[16px] leading-[1.75] text-[#c5d4ca]">
                            Connect to a network that has been running since 2014. TLS everywhere, IPv4 and IPv6, and channels full of people who actually want to talk.
                        </p>
                    </div>

                    <div className="relative flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#a9c3b4]">
                        <span className="flex items-center gap-2"><i className="fa-solid fa-lock text-[10px]"></i> TLS +6697</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-network-wired text-[10px]"></i> IPv4 + IPv6</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-earth-asia text-[10px]"></i> 3 global regions</span>
                    </div>
                </aside>

                {/* Form panel */}
                <main className="flex min-h-[100dvh] flex-col lg:min-h-0">
                    <div className="flex items-center justify-between px-6 py-5 lg:hidden">
                        <Link href="/" className="flex items-center gap-2.5">
                            <div className="w-8 h-8 text-[var(--forest)]">
                                <Logo />
                            </div>
                            <span className="font-serif text-[22px] leading-none tracking-[-0.015em]">
                                <span className="font-medium">Nation</span><span className="font-bold">CHAT</span>
                            </span>
                        </Link>
                        <Link href="/" className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                            Back to site ↗
                        </Link>
                    </div>

                    <div className="flex flex-1 items-center justify-center px-6 py-8 sm:py-12">
                        <div className="w-full max-w-[430px]">
                            <div className="mb-7">
                                <span className="nc-label">Live IRC</span>
                                <h2 className="font-serif text-[34px] sm:text-[40px] leading-[1.08] tracking-[-0.02em] mt-3">Connect in seconds.</h2>
                                <p className="mt-3 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                                    Pick a nickname and join the network. No account, no download.
                                </p>
                            </div>

                            {error && (
                                <div className="mb-4 flex items-start gap-2.5 rounded-[10px] border border-red-500/30 bg-red-500/10 px-4 py-3 text-[13px] leading-relaxed text-red-700 dark:text-red-300">
                                    <i className="fa-solid fa-triangle-exclamation mt-0.5"></i>
                                    <span>{error}</span>
                                </div>
                            )}

                            <form
                                onSubmit={handleConnect}
                                className="rounded-[16px] border border-[var(--card-border)] bg-[var(--card-bg)] p-6 sm:p-7 space-y-5 shadow-[0_18px_40px_-30px_rgba(14,20,23,0.45)]"
                            >
                                <div>
                                    <label htmlFor="wc-nick" className="nc-label block mb-2">Nickname</label>
                                    <div className="relative">
                                        <i className="fa-solid fa-user absolute left-3.5 top-1/2 -translate-y-1/2 text-[11px] text-[var(--text-secondary)] pointer-events-none"></i>
                                        <input
                                            id="wc-nick"
                                            type="text"
                                            value={nick}
                                            onChange={(e) => setNick(e.target.value)}
                                            maxLength={30}
                                            className="nc-input"
                                            style={{ paddingLeft: '40px' }}
                                            placeholder="Pick a nickname…"
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="wc-server" className="nc-label block mb-2">Server</label>
                                    <div className="relative">
                                        <i className="fa-solid fa-server absolute left-3.5 top-1/2 -translate-y-1/2 text-[11px] text-[var(--text-secondary)] pointer-events-none"></i>
                                        <select
                                            id="wc-server"
                                            className="nc-input appearance-none"
                                            style={{ paddingLeft: '40px', paddingRight: '36px' }}
                                            value={selectedServer}
                                            onChange={(e) => setSelectedServer(e.target.value)}
                                        >
                                            <option value="irc.nationchat.org">NationCHAT Global</option>
                                            <option value="newyork.nationchat.org">USA, New York</option>
                                        </select>
                                        <i className="fa-solid fa-chevron-down absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-[var(--text-secondary)] pointer-events-none"></i>
                                    </div>
                                    <p className="mt-1.5 font-mono text-[10px] text-[var(--text-secondary)]">{selectedServer}</p>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isConnecting}
                                    className="group w-full h-[46px] rounded-[9px] bg-[var(--forest-ink)] hover:bg-[var(--forest)] text-[#f4f7f4] text-[15px] font-semibold transition-colors disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
                                >
                                    {isConnecting ? (
                                        <><i className="fa-solid fa-circle-notch fa-spin"></i> Connecting…</>
                                    ) : (
                                        <><i className="fa-solid fa-plug group-hover:rotate-12 transition-transform"></i> Connect to NationCHAT</>
                                    )}
                                </button>
                            </form>

                            <div className="mt-5 space-y-2 text-center text-[12px] leading-relaxed text-[var(--text-secondary)]">
                                <p>
                                    By connecting you agree to our{' '}
                                    <a href="/policy" className="underline underline-offset-2 hover:text-[var(--text-primary)] transition-colors">Terms of Service</a>.
                                </p>
                                <p className="text-[var(--text-secondary)]/80">
                                    Tip: keep your nick forever - register later with <span className="font-mono text-[var(--accent)]">/msg X hello</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between px-6 pb-6 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        <span>NationCHAT · Since 2014</span>
                        <div className="flex items-center gap-4">
                            <Link href="/help" className="hover:text-[var(--text-primary)] transition-colors">Help</Link>
                            <Link href="/policy" className="hover:text-[var(--text-primary)] transition-colors">Terms</Link>
                        </div>
                    </div>
                </main>
            </div>
        )
    }

    // Main Chat Interface
    return (
        <div className="webchat-window flex flex-col h-[100dvh] bg-[var(--wc-bg)] text-[var(--wc-text)] font-mono overflow-hidden overscroll-none">
            {/* Reconnect / Connection Status Banner */}
            {!isConnected && hadSession && (
                <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-amber-500/15 border-b border-amber-500/40 text-amber-300 text-xs sm:text-sm flex-shrink-0 z-30">
                    <i className="fa-solid fa-plug-circle-bolt animate-pulse"></i>
                    <span className="flex-grow truncate">
                        {isConnecting
                            ? 'Connecting...'
                            : (connectionStatus && !connectionStatus.includes('Retrying'))
                                ? connectionStatus
                                : 'IRC connection dropped - reconnecting automatically. Your messages are queued.'}
                    </span>
                    {!isConnecting && (
                        <button
                            onClick={() => connect(selectedServer)}
                            className="text-xs font-bold border border-amber-400/60 hover:border-amber-300 hover:text-white rounded px-2.5 py-1 flex-shrink-0"
                        >
                            <i className="fa-solid fa-rotate-right mr-1"></i>Retry
                        </button>
                    )}
                    <button onClick={disconnect} className="text-xs text-amber-300 hover:text-white underline flex-shrink-0">Disconnect</button>
                </div>
            )}

            <div className="flex flex-grow min-h-0 relative">
                {/* Mobile sidebar backdrop (IRCCloud Buffer List Drawer Backdrop) */}
                {mobileSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity"
                        onClick={() => setMobileSidebarOpen(false)}
                        aria-hidden="true"
                    />
                )}

                {/* Left Sidebar - IRCCloud Buffer List (Channels & Direct Messages) */}
                <div
                    className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-[var(--wc-panel)] border-r border-[var(--wc-border)] flex flex-col flex-shrink-0 shadow-2xl transition-transform duration-200 ease-out md:static md:translate-x-0 md:w-64 md:shadow-none will-change-transform ${
                        mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
                >
                    {/* Network Branding Header */}
                    <div className="p-3.5 border-b border-[var(--wc-border)] flex justify-between items-center bg-[var(--wc-elev)]">
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse flex-shrink-0" title="Connected"></span>
                            <div className="min-w-0">
                                <h2 className="font-bold text-sm text-[var(--wc-text)] truncate leading-none">NationCHAT</h2>
                                <span className="text-[10px] text-[var(--wc-muted)] truncate block mt-0.5">irc.nationchat.org</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => { listChannels(); setShowListModal(true); setMobileSidebarOpen(false); }}
                                className="text-[var(--wc-muted)] hover:text-[var(--wc-accent)] p-1.5 rounded hover:bg-[var(--wc-hover)]"
                                title="Channel directory (Ctrl+K)"
                            >
                                <i className="fa-solid fa-table-list text-xs"></i>
                            </button>
                            <button
                                onClick={toggleTheme}
                                className="text-[var(--wc-muted)] hover:text-[var(--wc-accent)] p-1.5 rounded hover:bg-[var(--wc-hover)]"
                                title="Toggle Theme"
                            >
                                <i className={`fa-solid ${theme === 'dark' ? 'fa-sun text-yellow-400' : 'fa-moon'} text-xs`}></i>
                            </button>
                            <button
                                onClick={() => setMobileSidebarOpen(false)}
                                className="md:hidden p-1.5 text-[var(--wc-muted)] hover:text-[var(--wc-text)] rounded hover:bg-[var(--wc-hover)]"
                                aria-label="Close sidebar"
                            >
                                <i className="fa-solid fa-xmark text-sm"></i>
                            </button>
                        </div>
                    </div>

                    {/* Buffer List Body */}
                    <div className="flex-grow overflow-y-auto p-2 space-y-3 custom-scrollbar">
                        {/* Status/Server Window */}
                        <div>
                            <button
                                onClick={() => { setActiveChannel('*status'); setMobileSidebarOpen(false); }}
                                className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 text-xs transition-colors ${
                                    activeChannel === '*status'
                                        ? 'bg-[var(--wc-accent-soft)] text-[var(--wc-accent)] font-bold border border-[var(--wc-accent-line)]'
                                        : 'hover:bg-[var(--wc-hover)] text-[var(--wc-muted)]'
                                }`}
                            >
                                <i className="fa-solid fa-server w-4 text-center text-[var(--wc-accent)]"></i>
                                <span className="flex-grow">Server Status</span>
                                {channels['*status']?.unread > 0 && activeChannel !== '*status' && (
                                    <span className="bg-red-600 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 leading-none">
                                        {channels['*status'].unread}
                                    </span>
                                )}
                            </button>
                        </div>

                        {/* Channels Buffer Section */}
                        <div>
                            <div className="px-2 py-1 flex items-center justify-between text-[11px] uppercase tracking-wider text-[var(--wc-muted)] font-bold">
                                <span>Channels ({channelBuffers.length})</span>
                                <button
                                    onClick={() => setQuickJoinOpen(open => !open)}
                                    className="p-1 hover:text-[var(--wc-accent)] text-[11px] rounded"
                                    title="Join Channel"
                                    aria-label="Join Channel"
                                >
                                    <i className="fa-solid fa-plus mr-0.5"></i> Join
                                </button>
                            </div>

                            {/* Inline Quick Join Channel Form */}
                            {quickJoinOpen && (
                                <form onSubmit={handleQuickJoin} className="my-1.5 p-2 bg-[var(--wc-elev)] border border-[var(--wc-border)] rounded-lg space-y-1.5">
                                    <div className="text-[11px] text-[var(--wc-muted)]">Enter channel name:</div>
                                    <div className="flex gap-1">
                                        <input
                                            type="text"
                                            value={quickJoinInput}
                                            onChange={(e) => setQuickJoinInput(e.target.value)}
                                            placeholder="#channel"
                                            className="w-full bg-[var(--wc-bg)] border border-[var(--wc-border)] text-xs text-[var(--wc-text)] px-2 py-1 rounded outline-none focus:border-[var(--wc-accent)]"
                                            autoFocus
                                        />
                                        <button type="submit" className="px-2.5 py-1 bg-[var(--forest)] text-white font-bold text-xs rounded hover:brightness-110">
                                            Join
                                        </button>
                                    </div>
                                </form>
                            )}

                            <div className="space-y-0.5 mt-1">
                                {channelBuffers.map(chan => {
                                    const chanData = channels[chan];
                                    const isActive = activeChannel === chan;
                                    const unread = chanData?.unread || 0;

                                    return (
                                        <div
                                            key={chan}
                                            className={`group w-full rounded-lg flex items-center transition-colors ${
                                                isActive
                                                    ? 'bg-[var(--wc-accent-soft)] text-[var(--wc-accent)] font-bold border border-[var(--wc-accent-line)]'
                                                    : 'hover:bg-[var(--wc-hover)] text-[var(--wc-muted)] hover:text-[var(--wc-text)]'
                                            }`}
                                        >
                                            <button
                                                onClick={() => { setActiveChannel(chan); setMobileSidebarOpen(false); }}
                                                className="flex-grow text-left px-2.5 py-2 flex items-center gap-2 text-xs min-w-0"
                                            >
                                                <span className={`font-bold ${isActive ? 'text-[var(--wc-accent)]' : 'text-green-500'}`}>#</span>
                                                <span className="truncate">{chan.replace(/^[#&]+/, '')}</span>
                                            </button>

                                            <div className="flex items-center gap-1 pr-2 flex-shrink-0">
                                                {unread > 0 && !isActive && (
                                                    <span className="bg-red-600 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 leading-none animate-pulse">
                                                        {unread}
                                                    </span>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        partChannel(chan);
                                                    }}
                                                    className="opacity-0 group-hover:opacity-100 hover:text-red-400 p-1 text-xs transition-opacity rounded"
                                                    title={`Leave ${chan}`}
                                                    aria-label={`Leave channel ${chan}`}
                                                >
                                                    <i className="fa-solid fa-xmark"></i>
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}

                                {channelBuffers.length === 0 && (
                                    <div className="px-3 py-2 text-xs text-[var(--wc-muted)] italic">
                                        No channels joined.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Direct Messages / Queries Section (IRCCloud style) */}
                        {queryBuffers.length > 0 && (
                            <div>
                                <div className="px-2 py-1 text-[11px] uppercase tracking-wider text-[var(--wc-muted)] font-bold">
                                    Direct Messages ({queryBuffers.length})
                                </div>
                                <div className="space-y-0.5 mt-1">
                                    {queryBuffers.map(targetNick => {
                                        const queryData = channels[targetNick];
                                        const isActive = activeChannel === targetNick;
                                        const unread = queryData?.unread || 0;

                                        return (
                                            <div
                                                key={targetNick}
                                                className={`group w-full rounded-lg flex items-center transition-colors ${
                                                    isActive
                                                        ? 'bg-[var(--wc-accent-soft)] text-[var(--wc-accent)] font-bold border border-[var(--wc-accent-line)]'
                                                        : 'hover:bg-[var(--wc-hover)] text-[var(--wc-muted)] hover:text-[var(--wc-text)]'
                                                }`}
                                            >
                                                <button
                                                    onClick={() => { setActiveChannel(targetNick); setMobileSidebarOpen(false); }}
                                                    className="flex-grow text-left px-2.5 py-2 flex items-center gap-2 text-xs min-w-0"
                                                >
                                                    <i className="fa-regular fa-comment-dots text-[var(--wc-accent)]"></i>
                                                    <span className="truncate">{targetNick}</span>
                                                </button>

                                                <div className="flex items-center gap-1 pr-2 flex-shrink-0">
                                                    {unread > 0 && !isActive && (
                                                        <span className="bg-red-600 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 leading-none">
                                                            {unread}
                                                        </span>
                                                    )}
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            partChannel(targetNick);
                                                        }}
                                                        className="opacity-0 group-hover:opacity-100 hover:text-red-400 p-1 text-xs transition-opacity rounded"
                                                        title={`Close chat with ${targetNick}`}
                                                        aria-label={`Close conversation with ${targetNick}`}
                                                    >
                                                        <i className="fa-solid fa-xmark"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Bottom User Nick & Utility Dock */}
                    <div className="p-3 border-t border-[var(--wc-border)] bg-[var(--wc-elev)] space-y-2">
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500 flex-shrink-0"></div>
                                <span className="text-xs font-bold truncate text-[var(--wc-text)]">{nick}</span>
                            </div>
                            <button
                                className="text-[11px] text-[var(--wc-accent)] hover:underline flex-shrink-0 font-medium"
                                onClick={() => {
                                    const newNick = prompt("Enter new nickname:", nick);
                                    if (newNick && newNick.trim()) changeNick(newNick.trim());
                                }}
                            >
                                Change
                            </button>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1 border-t border-[var(--wc-border)]/60 text-[var(--wc-muted)]">
                            <button onClick={toggleSound} className={`p-1.5 rounded hover:text-[var(--wc-text)] ${soundEnabled ? 'text-[var(--wc-accent)]' : ''}`} title="Sound Alerts">
                                <i className={`fa-solid ${soundEnabled ? 'fa-volume-high' : 'fa-volume-off'}`}></i>
                            </button>
                            <button onClick={() => { listChannels(); setShowListModal(true); setMobileSidebarOpen(false); }} className="p-1.5 rounded hover:text-[var(--wc-text)]" title="Explore Channels">
                                <i className="fa-solid fa-compass"></i>
                            </button>
                            <button onClick={disconnect} className="p-1.5 rounded text-red-400 hover:text-red-300" title="Disconnect">
                                <i className="fa-solid fa-power-off"></i>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Chat Area */}
                <div className="flex-grow flex flex-col min-w-0 bg-[var(--wc-bg)]">
                    {/* Header Bar */}
                    <div className="h-12 bg-[var(--wc-elev)] border-b border-[var(--wc-border)] flex items-center px-3 sm:px-4 justify-between gap-2 flex-shrink-0">
                        {/* Channel / Buffer Title */}
                        <div className="flex items-center gap-2.5 min-w-0">
                            {/* Mobile Hamburger to open channels sidebar */}
                            <button
                                onClick={() => { setMobileSidebarOpen(true); setMobileUsersOpen(false); }}
                                className="md:hidden relative p-1.5 -ml-1 text-[var(--wc-text)] hover:text-[var(--wc-accent)] focus:outline-none flex-shrink-0"
                                title="Open channels"
                                aria-label="Open channels list"
                            >
                                <i className="fa-solid fa-bars text-lg"></i>
                                {totalUnreadCount > 0 && (
                                    <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-red-600 rounded-full ring-2 ring-[var(--wc-elev)] animate-pulse" />
                                )}
                            </button>

                            <button
                                onClick={() => {
                                    if (activeChannel !== '*status') {
                                        setShowTopicDrawer(prev => !prev);
                                    }
                                }}
                                className="flex items-center gap-1.5 text-left group min-w-0 focus:outline-none"
                                title="Click to view topic & channel info"
                            >
                                <div className="font-bold text-[var(--wc-text)] text-base sm:text-lg truncate group-hover:text-[var(--wc-accent)] transition-colors">
                                    {activeChannel === '*status'
                                        ? 'Server Status'
                                        : /^[#&]/.test(activeChannel)
                                            ? activeChannel
                                            : `@${activeChannel}`}
                                </div>
                                {activeChannel !== '*status' && /^[#&]/.test(activeChannel) && (
                                    <i className={`fa-solid fa-chevron-down text-[10px] text-[var(--wc-muted)] group-hover:text-[var(--wc-accent)] transition-transform ${showTopicDrawer ? 'rotate-180' : ''}`}></i>
                                )}
                            </button>

                            {/* Desktop Topic Snippet */}
                            {activeChannel !== '*status' && channels[activeChannel]?.topic && (
                                <div className="hidden lg:block text-xs text-[var(--wc-muted)] truncate max-w-md cursor-pointer" onClick={() => setShowTopicDrawer(prev => !prev)}>
                                    {channels[activeChannel].topic}
                                </div>
                            )}
                        </div>

                        {/* Top Right Actions */}
                        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                            {/* Quick search button */}
                            <button
                                onClick={() => setSearchOpen(open => !open)}
                                className={`p-1.5 rounded hover:text-[var(--wc-text)] ${searchOpen ? 'text-[var(--wc-accent)] bg-[var(--wc-accent-soft)]' : 'text-[var(--wc-muted)]'}`}
                                title="Search channel messages (Ctrl+F)"
                                aria-label="Search channel messages"
                            >
                                <i className="fa-solid fa-magnifying-glass text-sm"></i>
                            </button>

                            {/* Mobile Users Button (only for IRC channels) */}
                            {activeChannel !== '*status' && channels[activeChannel] && /^[#&]/.test(activeChannel) && (
                                <button
                                    onClick={() => { setMobileUsersOpen(true); setMobileSidebarOpen(false); }}
                                    className="md:hidden flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--wc-panel)] border border-[var(--wc-border)] text-xs text-[var(--wc-text)] hover:border-[var(--wc-accent)] active:scale-95 transition-all"
                                    title="View channel users"
                                    aria-label="View channel users"
                                >
                                    <i className="fa-solid fa-users text-[10px] text-[var(--wc-accent)]"></i>
                                    <span className="font-semibold">{channels[activeChannel].users?.length || 0}</span>
                                </button>
                            )}

                            {/* Channel directory modal button */}
                            <button
                                onClick={() => { listChannels(); setShowListModal(true); }}
                                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded border border-[var(--wc-border)] hover:border-[var(--wc-accent)] text-[var(--wc-muted)] hover:text-[var(--wc-text)]"
                                title="Browse all channels"
                            >
                                <i className="fa-solid fa-table-list text-[10px]"></i>
                                <span>Channels</span>
                            </button>
                        </div>
                    </div>

                    {/* Expandable Topic Drawer (IRCCloud Style) */}
                    {showTopicDrawer && activeChannel !== '*status' && (
                        <div className="bg-[var(--wc-panel)] border-b border-[var(--wc-border)] p-3 shadow-lg z-20 transition-all">
                            <div className="flex items-start justify-between gap-3 max-w-4xl mx-auto">
                                <div className="space-y-1 min-w-0">
                                    <div className="text-[10px] uppercase font-bold tracking-wider text-[var(--wc-accent)] flex items-center gap-1.5">
                                        <i className="fa-solid fa-circle-info"></i> Channel Topic
                                    </div>
                                    <div className="text-xs sm:text-sm text-[var(--wc-text)] break-words">
                                        {channels[activeChannel]?.topic ? (
                                            <MessageContent text={channels[activeChannel].topic} />
                                        ) : (
                                            <span className="text-[var(--wc-muted)] italic">No topic is currently set for this channel.</span>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    {isCurrentUserOp && (
                                        <button
                                            onClick={() => {
                                                const currentTopic = channels[activeChannel]?.topic || '';
                                                const newTopic = prompt("Enter new channel topic:", currentTopic);
                                                if (newTopic !== null) {
                                                    sendMessage(`/topic ${activeChannel} ${newTopic}`);
                                                }
                                            }}
                                            className="text-xs px-2.5 py-1 rounded bg-[var(--wc-elev)] border border-[var(--wc-border)] hover:border-[var(--wc-accent)] text-[var(--wc-text)] font-semibold"
                                        >
                                            Edit Topic
                                        </button>
                                    )}
                                    <button
                                        onClick={() => setShowTopicDrawer(false)}
                                        className="text-[var(--wc-muted)] hover:text-[var(--wc-text)] p-1"
                                    >
                                        <i className="fa-solid fa-xmark"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Messages Feed */}
                    <div className="flex-grow overflow-y-auto p-3 sm:p-4 space-y-1.5 custom-scrollbar">
                        {(() => {
                            const all = messages[activeChannel] || [];
                            const filtered = searchOpen && searchQuery
                                ? all.filter(m => (m.message || m.text || '').toLowerCase().includes(searchQuery.toLowerCase()))
                                : all;

                            if (filtered.length === 0) {
                                return (
                                    <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[var(--wc-muted)]">
                                        <div className="w-12 h-12 rounded-full bg-[var(--wc-elev)] flex items-center justify-center text-[var(--wc-accent)] mb-2">
                                            <i className="fa-regular fa-comments text-xl"></i>
                                        </div>
                                        <div className="font-bold text-sm text-[var(--wc-text)]">Welcome to {activeChannel}</div>
                                        <div className="text-xs mt-1 max-w-sm">This is the start of the message history. Say hello to begin chatting!</div>
                                    </div>
                                );
                            }

                            return filtered.map((msg: any, idx: number) => { // eslint-disable-line @typescript-eslint/no-explicit-any
                                const rawText = msg.message || msg.text || '';
                                const isMentioned = nick && rawText && nameMentioned(rawText, nick);

                                return (
                                    <div
                                        key={idx}
                                        className={`text-sm py-[2px] break-words leading-relaxed rounded transition-colors ${
                                            isMentioned
                                                ? 'bg-[var(--wc-accent-soft)] border-l-2 border-[var(--wc-accent)] pl-2 py-1'
                                                : ''
                                        } ${msg.type === 'action' ? 'italic text-[var(--wc-accent)]' : ''} ${msg.type === 'notice' ? 'text-[var(--wc-muted)]' : ''} ${msg.type === 'error' ? 'text-red-400' : ''}`}
                                    >
                                        <span className="text-[var(--wc-muted)] text-[11px] mr-2 inline-block select-none whitespace-nowrap tabular-nums opacity-60">
                                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                                        </span>

                                        {msg.type === 'message' && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (msg.nick) {
                                                        if (typeof window !== 'undefined' && window.innerWidth < 768) {
                                                            handleMobileUserClick(msg.nick);
                                                        } else {
                                                            queryUser(msg.nick);
                                                        }
                                                    }
                                                }}
                                                className={`font-bold mr-1.5 hover:underline focus:outline-none ${msg.nick === nick ? 'text-[var(--wc-accent)]' : 'text-[var(--wc-text)]'}`}
                                                style={{ color: stringToColor(msg.nick || 'System') }}
                                            >
                                                &lt;{msg.nick}&gt;
                                            </button>
                                        )}

                                        {msg.type === 'join' && <span className="text-green-500 font-bold text-xs mr-1.5">→ JOIN: </span>}
                                        {msg.type === 'part' && <span className="text-[var(--wc-accent)] font-bold text-xs mr-1.5">← PART: </span>}
                                        {msg.type === 'quit' && <span className="text-red-400 font-bold text-xs mr-1.5">← QUIT: </span>}
                                        {msg.type === 'nick' && <span className="text-yellow-400 font-bold text-xs mr-1.5">• NICK: </span>}

                                        <span className="text-sm break-words"><MessageContent text={rawText} /></span>
                                    </div>
                                );
                            });
                        })()}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Bottom Chat Input Bar (Mobile PWA & Touch Optimized) */}
                    <div
                        className="bg-[var(--wc-elev)] border-t border-[var(--wc-border)] flex-shrink-0"
                        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
                    >
                        {/* Quick Emoji Bar (IRCCloud style) */}
                        {showEmojiPicker && (
                            <div className="p-2 border-b border-[var(--wc-border)] bg-[var(--wc-panel)] flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
                                <span className="text-[11px] font-bold text-[var(--wc-muted)] px-1 uppercase flex-shrink-0">Emojis</span>
                                {POPULAR_EMOJIS.map((emoji) => (
                                    <button
                                        key={emoji}
                                        type="button"
                                        onClick={() => handleInsertEmoji(emoji)}
                                        className="p-1.5 hover:bg-[var(--wc-hover)] rounded text-base active:scale-125 transition-transform flex-shrink-0"
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Quick Command Assistant Sheet */}
                        {showQuickCommands && (
                            <div className="p-2.5 border-b border-[var(--wc-border)] bg-[var(--wc-panel)] max-h-48 overflow-y-auto custom-scrollbar">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--wc-muted)] mb-1.5 px-1">
                                    IRC Quick Commands
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                                    {COMMANDS.map((item) => (
                                        <button
                                            key={item.cmd}
                                            type="button"
                                            onClick={() => handleSelectCommand(item.cmd)}
                                            className="text-left px-2.5 py-1.5 rounded bg-[var(--wc-elev)] hover:bg-[var(--wc-accent-soft)] border border-[var(--wc-border)] hover:border-[var(--wc-accent)] text-xs transition-colors"
                                        >
                                            <span className="font-bold text-[var(--wc-accent)]">{item.cmd}</span>
                                            <span className="block text-[10px] text-[var(--wc-muted)] truncate">{item.desc}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSendMessage} className="p-2 sm:p-3 flex items-center gap-1.5 sm:gap-2 relative">
                            {/* Command Autocomplete Dropdown */}
                            {showCommandMenu && (
                                <div className="absolute bottom-full left-2 mb-2 w-72 max-w-[calc(100vw-1rem)] bg-[var(--wc-panel)] border border-[var(--wc-border)] rounded-xl shadow-2xl overflow-hidden z-50">
                                    {commandSearchResults.map((cmd, idx) => (
                                        <div
                                            key={cmd.cmd}
                                            className={`px-3 py-2 text-xs flex justify-between cursor-pointer ${idx === selectedCmdIndex ? 'bg-[var(--forest)] text-white font-bold' : 'text-[var(--wc-text)] hover:bg-[var(--wc-hover)]'}`}
                                            onClick={() => {
                                                setInputMessage(cmd.cmd + ' ');
                                                setShowCommandMenu(false);
                                                inputRef.current?.focus();
                                            }}
                                        >
                                            <span className="font-bold">{cmd.cmd}</span>
                                            <span className="text-[var(--wc-muted)] text-[11px]">{cmd.desc}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Desktop Nick Badge */}
                            <span className="hidden sm:flex px-3 py-2 bg-[var(--wc-bg)] text-[var(--wc-muted)] border border-[var(--wc-border)] rounded-lg font-bold select-none items-center text-xs">
                                {nick}
                            </span>

                            {/* Quick Slash Command Button */}
                            <button
                                type="button"
                                onClick={() => {
                                    setShowQuickCommands(prev => !prev);
                                    setShowEmojiPicker(false);
                                }}
                                className={`px-2.5 py-2 rounded-lg border text-xs font-mono font-bold transition-colors ${
                                    showQuickCommands
                                        ? 'bg-[var(--forest)] text-white border-[var(--wc-accent)]'
                                        : 'bg-[var(--wc-bg)] border-[var(--wc-border)] text-[var(--wc-muted)] hover:text-[var(--wc-accent)] hover:border-[var(--wc-accent-line)]'
                                }`}
                                title="IRC Slash Commands"
                                aria-label="IRC Commands Helper"
                            >
                                /
                            </button>

                            {/* Quick Emoji Picker Button */}
                            <button
                                type="button"
                                onClick={() => {
                                    setShowEmojiPicker(prev => !prev);
                                    setShowQuickCommands(false);
                                }}
                                className={`px-2.5 py-2 rounded-lg border text-sm transition-colors ${
                                    showEmojiPicker
                                        ? 'bg-[var(--wc-accent-soft)] border-[var(--wc-accent)] text-[var(--wc-accent)]'
                                        : 'bg-[var(--wc-bg)] border-[var(--wc-border)] text-[var(--wc-muted)] hover:text-[var(--wc-text)]'
                                }`}
                                title="Insert Emoji"
                                aria-label="Emoji Picker"
                            >
                                😀
                            </button>

                            {/* Main Chat Input (16px font on mobile prevents iOS auto-zoom!) */}
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputMessage}
                                onChange={(e) => handleInputHooks(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="flex-grow bg-[var(--wc-bg)] text-[var(--wc-text)] px-3 sm:px-4 py-2 text-[16px] md:text-sm border border-[var(--wc-border)] rounded-lg focus:border-[var(--wc-accent)] focus:ring-1 focus:ring-[var(--wc-accent)] outline-none transition-all placeholder:text-[var(--wc-muted)]/60"
                                placeholder={`Message ${activeChannel === '*status' ? 'Server' : activeChannel}...`}
                            />

                            {/* Send Button */}
                            <button
                                type="submit"
                                disabled={!inputMessage.trim()}
                                className="px-3.5 sm:px-4 py-2 bg-gradient-to-r from-[#335a47] to-[#177a58] text-white rounded-lg font-bold disabled:opacity-30 disabled:pointer-events-none active:scale-95 transition-all flex items-center justify-center flex-shrink-0 shadow-md"
                                aria-label="Send message"
                            >
                                <i className="fa-solid fa-paper-plane text-xs sm:text-sm"></i>
                            </button>
                        </form>
                    </div>
                </div>

                {/* Mobile Users Backdrop */}
                {mobileUsersOpen && activeChannel !== '*status' && (
                    <div
                        className="fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity"
                        onClick={() => setMobileUsersOpen(false)}
                        aria-hidden="true"
                    />
                )}

                {/* Right Sidebar - IRCCloud Style Member Drawer */}
                {activeChannel !== '*status' && channels[activeChannel] && /^[#&]/.test(activeChannel) && (
                    <div
                        className={`fixed inset-y-0 right-0 z-50 w-72 max-w-[85vw] bg-[var(--wc-panel)] border-l border-[var(--wc-border)] flex flex-col flex-shrink-0 shadow-2xl transition-transform duration-200 ease-out md:static md:translate-x-0 md:w-56 md:shadow-none will-change-transform ${
                            mobileUsersOpen ? 'translate-x-0' : 'translate-x-full'
                        }`}
                    >
                        {/* Member Drawer Header */}
                        <div className="p-3.5 border-b border-[var(--wc-border)] text-xs font-bold uppercase text-[var(--wc-muted)] flex items-center justify-between bg-[var(--wc-elev)]">
                            <span className="flex items-center gap-1.5">
                                <i className="fa-solid fa-users text-[var(--wc-accent)]"></i>
                                <span>{channels[activeChannel].users?.length || 0} Members</span>
                            </span>
                            <button
                                onClick={() => setMobileUsersOpen(false)}
                                className="md:hidden p-1 text-[var(--wc-muted)] hover:text-[var(--wc-text)]"
                                aria-label="Close users drawer"
                            >
                                <i className="fa-solid fa-xmark text-sm"></i>
                            </button>
                        </div>

                        {/* Categorized Member List (Operators, Voiced, Members) */}
                        <div className="flex-grow overflow-y-auto p-2 space-y-3 custom-scrollbar">
                            {(() => {
                                const users = channels[activeChannel].users || [];
                                const ops = users.filter((u: any) => u.modes.includes('o')); // eslint-disable-line @typescript-eslint/no-explicit-any
                                const voices = users.filter((u: any) => !u.modes.includes('o') && u.modes.includes('v')); // eslint-disable-line @typescript-eslint/no-explicit-any
                                const regulars = users.filter((u: any) => !u.modes.includes('o') && !u.modes.includes('v')); // eslint-disable-line @typescript-eslint/no-explicit-any

                                const renderUserRow = (user: any, badgeIcon: string, badgeColor: string) => ( // eslint-disable-line @typescript-eslint/no-explicit-any
                                    <div
                                        key={user.nick}
                                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-[var(--wc-hover)] cursor-pointer md:cursor-context-menu group transition-colors"
                                        onContextMenu={(e) => handleUserRightClick(e, user.nick)}
                                        onClick={() => {
                                            if (typeof window !== 'undefined' && window.innerWidth < 768) {
                                                handleMobileUserClick(user.nick);
                                            } else {
                                                queryUser(user.nick);
                                            }
                                        }}
                                        onDoubleClick={() => { queryUser(user.nick); stopWhoisHover(); }}
                                        onMouseEnter={(e) => startWhoisHover(e, user.nick)}
                                        onMouseLeave={scheduleWhoisClose}
                                    >
                                        {badgeIcon ? (
                                            <span className={`text-[10px] w-4 text-center font-bold ${badgeColor}`}>
                                                {badgeIcon}
                                            </span>
                                        ) : (
                                            <span className="w-4 h-4 rounded-full bg-[var(--wc-elev)] text-[9px] flex items-center justify-center font-bold text-[var(--wc-muted)]">
                                                {user.nick[0]?.toUpperCase()}
                                            </span>
                                        )}
                                        <span className={`text-xs truncate ${user.modes.includes('o') ? 'text-[var(--wc-text)] font-semibold' : 'text-[var(--wc-muted)] group-hover:text-[var(--wc-text)]'}`}>
                                            {user.nick}
                                        </span>
                                    </div>
                                );

                                return (
                                    <>
                                        {ops.length > 0 && (
                                            <div>
                                                <div className="px-2 py-0.5 text-[10px] uppercase font-bold text-red-400/90 tracking-wider">
                                                    Operators ({ops.length})
                                                </div>
                                                <div className="space-y-0.5 mt-0.5">
                                                    {ops.map(u => renderUserRow(u, '@', 'text-red-500'))}
                                                </div>
                                            </div>
                                        )}

                                        {voices.length > 0 && (
                                            <div>
                                                <div className="px-2 py-0.5 text-[10px] uppercase font-bold text-green-400/90 tracking-wider">
                                                    Voiced ({voices.length})
                                                </div>
                                                <div className="space-y-0.5 mt-0.5">
                                                    {voices.map(u => renderUserRow(u, '+', 'text-green-500'))}
                                                </div>
                                            </div>
                                        )}

                                        <div>
                                            <div className="px-2 py-0.5 text-[10px] uppercase font-bold text-[var(--wc-muted)] tracking-wider">
                                                Members ({regulars.length})
                                            </div>
                                            <div className="space-y-0.5 mt-0.5">
                                                {regulars.map(u => renderUserRow(u, '', ''))}
                                            </div>
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile User Action Bottom Sheet (IRCCloud Mobile Signature Experience) */}
            {selectedMobileUser && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 flex flex-col justify-end md:hidden animate-fade-in"
                    onClick={() => setSelectedMobileUser(null)}
                >
                    <div
                        className="bg-[var(--wc-panel)] border-t border-[var(--wc-border)] rounded-t-2xl shadow-2xl p-4 max-h-[85vh] overflow-y-auto space-y-4"
                        onClick={(e) => e.stopPropagation()}
                        style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
                    >
                        {/* Pull Bar */}
                        <div className="w-12 h-1 rounded-full bg-[var(--wc-border)] mx-auto -mt-1"></div>

                        {/* User Header */}
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#335a47] to-[#177a58] text-white font-bold text-lg flex items-center justify-center shadow-lg">
                                {selectedMobileUser[0]?.toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-grow">
                                <h3 className="font-bold text-base text-[var(--wc-text)] truncate">{selectedMobileUser}</h3>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    <span className="text-xs text-[var(--wc-muted)]">Active in {activeChannel}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedMobileUser(null)}
                                className="p-1.5 text-[var(--wc-muted)] hover:text-[var(--wc-text)] rounded-full bg-[var(--wc-elev)]"
                            >
                                <i className="fa-solid fa-xmark text-sm"></i>
                            </button>
                        </div>

                        {/* Whois info display if loaded */}
                        {mobileUserWhoisData?.loading && (
                            <div className="p-3 bg-[var(--wc-elev)] border border-[var(--wc-border)] rounded-xl text-xs text-[var(--wc-muted)] flex items-center gap-2">
                                <i className="fa-solid fa-spinner fa-spin text-[var(--wc-accent)]"></i>
                                Loading WHOIS information...
                            </div>
                        )}

                        {mobileUserWhoisData && !mobileUserWhoisData.loading && mobileUserWhoisData.data && (
                            <div className="p-3 bg-[var(--wc-elev)] border border-[var(--wc-border)] rounded-xl text-xs space-y-1.5">
                                {(mobileUserWhoisData.data.realName || mobileUserWhoisData.data.hostname) && (
                                    <div>
                                        <span className="text-[var(--wc-muted)]">Host: </span>
                                        <span className="text-[var(--wc-text)] font-mono break-all">
                                            {mobileUserWhoisData.data.ident ? `${mobileUserWhoisData.data.ident}@` : ''}{mobileUserWhoisData.data.hostname || ' - '}
                                        </span>
                                    </div>
                                )}
                                {mobileUserWhoisData.data.channels && (
                                    <div>
                                        <span className="text-[var(--wc-muted)]">Channels: </span>
                                        <span className="text-green-400">{mobileUserWhoisData.data.channels}</span>
                                    </div>
                                )}
                                {mobileUserWhoisData.data.idleHuman && (
                                    <div>
                                        <span className="text-[var(--wc-muted)]">Idle: </span>
                                        <span className="text-[var(--wc-text)]">{mobileUserWhoisData.data.idleHuman}</span>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* 1-Tap Action Grid */}
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    queryUser(selectedMobileUser);
                                    setSelectedMobileUser(null);
                                    setMobileUsersOpen(false);
                                }}
                                className="p-3 rounded-xl bg-gradient-to-r from-[var(--wc-accent-soft)] to-[var(--wc-accent-soft)] border border-[var(--wc-accent-line)] hover:border-[var(--wc-accent)] text-left space-y-1 transition-all"
                            >
                                <i className="fa-regular fa-comment-dots text-[var(--wc-accent)] text-base"></i>
                                <div className="font-bold text-xs text-[var(--wc-text)]">Direct Message</div>
                                <div className="text-[10px] text-[var(--wc-muted)]">Start private chat</div>
                            </button>

                            <button
                                type="button"
                                onClick={() => requestWhois(selectedMobileUser)}
                                className="p-3 rounded-xl bg-[var(--wc-elev)] border border-[var(--wc-border)] hover:border-[var(--wc-accent)] text-left space-y-1 transition-all"
                            >
                                <i className="fa-solid fa-circle-info text-[var(--wc-accent)] text-base"></i>
                                <div className="font-bold text-xs text-[var(--wc-text)]">WHOIS Info</div>
                                <div className="text-[10px] text-[var(--wc-muted)]">Lookup server details</div>
                            </button>

                            <button
                                type="button"
                                onClick={() => copyNickToClipboard(selectedMobileUser)}
                                className="p-3 rounded-xl bg-[var(--wc-elev)] border border-[var(--wc-border)] hover:border-[var(--wc-accent)] text-left space-y-1 transition-all"
                            >
                                <i className="fa-regular fa-copy text-green-400 text-base"></i>
                                <div className="font-bold text-xs text-[var(--wc-text)]">
                                    {copiedFeedback ? 'Copied!' : 'Copy Nick'}
                                </div>
                                <div className="text-[10px] text-[var(--wc-muted)]">Copy to clipboard</div>
                            </button>

                            <button
                                type="button"
                                onClick={() => toggleIgnore(selectedMobileUser)}
                                className={`p-3 rounded-xl border text-left space-y-1 transition-all ${
                                    ignores.includes(selectedMobileUser.toLowerCase())
                                        ? 'bg-amber-500/15 border-amber-500 text-amber-300'
                                        : 'bg-[var(--wc-elev)] border-[var(--wc-border)] text-[var(--wc-text)] hover:border-[var(--wc-accent)]'
                                }`}
                            >
                                <i className="fa-solid fa-eye-slash text-base"></i>
                                <div className="font-bold text-xs">
                                    {ignores.includes(selectedMobileUser.toLowerCase()) ? 'Unignore User' : 'Ignore User'}
                                </div>
                                <div className="text-[10px] text-[var(--wc-muted)]">Toggle chat filter</div>
                            </button>
                        </div>

                        {/* Channel Operator Tools (Shown if current user is channel op) */}
                        {isCurrentUserOp && selectedMobileUser.toLowerCase() !== nick.toLowerCase() && (
                            <div className="pt-2 border-t border-[var(--wc-border)]">
                                <div className="text-[10px] uppercase font-bold text-red-400 tracking-wider mb-2">
                                    Operator Controls
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const reason = prompt(`Kick reason for ${selectedMobileUser}:`, "Rule violation");
                                            if (reason !== null) {
                                                sendMessage(`/kick ${activeChannel} ${selectedMobileUser} ${reason}`);
                                                setSelectedMobileUser(null);
                                            }
                                        }}
                                        className="py-2 px-3 rounded-lg bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-400 text-xs font-bold text-center"
                                    >
                                        <i className="fa-solid fa-user-xmark mr-1"></i> Kick User
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            sendMessage(`/ban ${activeChannel} ${selectedMobileUser}`);
                                            setSelectedMobileUser(null);
                                        }}
                                        className="py-2 px-3 rounded-lg bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-400 text-xs font-bold text-center"
                                    >
                                        <i className="fa-solid fa-ban mr-1"></i> Ban User
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Desktop Who-is hover popup (nicklist) */}
            {whoisHover && !contextMenu.visible && (
                <div
                    className="fixed z-50 w-80 bg-[var(--wc-panel)] border border-[var(--wc-border)] rounded-lg shadow-2xl overflow-hidden"
                    style={{ top: whoisHover.y, left: whoisHover.x }}
                    onClick={(e) => e.stopPropagation()}
                    onMouseEnter={clearWhoisCloseTimer}
                    onMouseLeave={scheduleWhoisClose}
                >
                    <div className="px-3 py-2 flex items-center gap-2 bg-[var(--wc-elev)] border-b border-[var(--wc-border)]">
                        <i className="fa-solid fa-circle-info text-[var(--wc-accent)]"></i>
                        <span className="font-bold text-[var(--wc-text)] truncate">{whoisHover.nick}</span>
                        {nickListHover?.loading && (
                            <span className="ml-auto text-xs text-[var(--wc-muted)] flex items-center gap-1">
                                <i className="fa-solid fa-spinner fa-spin text-[var(--wc-accent)]"></i> loading
                            </span>
                        )}
                        <button onClick={stopWhoisHover} className="ml-3 text-[var(--wc-muted)] hover:text-[var(--wc-text)]">
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <div className="px-3 py-2 text-sm max-h-[380px] overflow-y-auto custom-scrollbar">
                        {nickListHover?.loading && (
                            <div className="text-[var(--wc-muted)] py-1 flex items-center gap-2">
                                <i className="fa-solid fa-spinner fa-spin"></i>
                                Contacting server for WHOIS...
                            </div>
                        )}

                        {nickListHover && !nickListHover.loading && nickListHover.data && (
                            <>
                                {nickListHover.data.error === 'not_found' && (
                                    <div className="text-amber-500 py-1">No such nickname online.</div>
                                )}
                                {nickListHover.data.error === 'no_data' && (
                                    <div className="text-[var(--wc-muted)] py-1">No WHOIS data returned (server busy?).</div>
                                )}
                                {nickListHover.data.error === 'not_connected' && (
                                    <div className="text-[var(--wc-muted)] py-1">Not connected - WHOIS unavailable.</div>
                                )}
                                {!nickListHover.data.error && nickListHover.data.nick && (
                                    <div className="space-y-1.5">
                                        {(nickListHover.data.realName || nickListHover.data.hostname) && (
                                            <div className="text-[var(--wc-text)]">
                                                <b>{nickListHover.data.realName || nickListHover.data.nick}</b>
                                                {nickListHover.data.hostname && (
                                                    <span className="block text-xs text-[var(--wc-muted)] break-all">
                                                        {nickListHover.data.ident && `${nickListHover.data.ident}@`}{nickListHover.data.hostname}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                        {nickListHover.data.away && (
                                            <div className="text-xs text-amber-500 italic">
                                                <i className="fa-solid fa-mug-hot mr-1"></i>{nickListHover.data.away}
                                            </div>
                                        )}
                                        {nickListHover.data.channels && (
                                            <div className="text-xs text-[var(--wc-muted)] break-words">
                                                <span className="text-green-500 font-bold">#</span> {nickListHover.data.channels.split(' ').join(' ')}
                                            </div>
                                        )}
                                        {(nickListHover.data.server || nickListHover.data.serverInfo) && (
                                            <div className="text-xs text-[var(--wc-muted)]">
                                                <i className="fa-solid fa-server mr-1"></i>{nickListHover.data.server || ' - '} {nickListHover.data.serverInfo || ''}
                                            </div>
                                        )}
                                        <div className="text-xs text-[var(--wc-muted)]">
                                            <i className="fa-regular fa-clock mr-1"></i>Idle {nickListHover.data.idleHuman || nickListHover.data.idle || 'unknown'}
                                            {nickListHover.data.logon && ` · signed on ${new Date(parseInt(nickListHover.data.logon, 10) * 1000).toLocaleString()}`}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {nickListHover && !nickListHover.loading && nickListHover.data && !nickListHover.data.error && nickListHover.data.nick && (
                        <div className="px-3 py-2 border-t border-[var(--wc-border)] flex gap-2">
                            <button
                                onClick={() => { queryUser(whoisHover!.nick); stopWhoisHover(); }}
                                className="flex-1 text-xs bg-[var(--wc-strong)] text-white font-bold py-1.5 rounded flex items-center justify-center gap-1"
                            >
                                <i className="fa-regular fa-comment"></i> Query
                            </button>
                            <button
                                onClick={() => { toggleIgnore(whoisHover!.nick); stopWhoisHover(); }}
                                className={`flex-1 text-xs border ${ignores.includes(whoisHover!.nick.toLowerCase()) ? 'border-amber-500 text-amber-500' : 'border-[var(--wc-border)] text-[var(--wc-muted)] hover:text-[var(--wc-text)]'} font-bold py-1.5 rounded`}
                            >
                                {ignores.includes(whoisHover!.nick.toLowerCase()) ? 'Unignore' : 'Ignore'}
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Channel List Modal (Ctrl+K) */}
            {showListModal && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setShowListModal(false)}>
                    <div className="bg-[var(--wc-panel)] border border-[var(--wc-border)] rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="p-4 border-b border-[var(--wc-border)] flex items-center justify-between bg-[var(--wc-elev)]">
                            <h3 className="font-bold text-[var(--wc-text)] text-sm sm:text-base">
                                Channel Directory <span className="text-xs text-[var(--wc-muted)] ml-2">({channelList.length} channels · Ctrl+K)</span>
                            </h3>
                            <button onClick={() => setShowListModal(false)} className="text-[var(--wc-muted)] hover:text-[var(--wc-text)]">
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        <div className="flex-grow overflow-y-auto custom-scrollbar">
                            {channelListStatus === 'loading' && (
                                <div className="p-8 text-center text-[var(--wc-muted)] text-sm flex items-center justify-center gap-2">
                                    <i className="fa-solid fa-spinner fa-spin text-[var(--wc-accent)]"></i>
                                    Fetching channel list from network...
                                </div>
                            )}
                            {channelListStatus === 'unsupported' && (
                                <div className="p-8 text-center text-[var(--wc-muted)] text-sm">
                                    This network does not expose a public channel list.
                                    <div className="text-xs mt-2 text-[var(--wc-muted)]">Hint: use /join #NationCHAT to get started.</div>
                                </div>
                            )}
                            {channelListStatus === 'loaded' && channelList.length === 0 && (
                                <div className="p-8 text-center text-[var(--wc-muted)] text-sm">
                                    No public channels right now - start one with /join #yourchannel.
                                </div>
                            )}
                            {channelList.map((c) => {
                                const joined = joinedChannels.includes(c.name);
                                return (
                                    <div key={c.name} className={`px-4 py-2.5 flex items-center gap-3 border-b border-[var(--wc-border)]/50 ${joined ? 'bg-[var(--wc-accent-soft)]' : 'hover:bg-[var(--wc-hover)]'}`}>
                                        <span className="text-green-500 font-bold">{c.name}</span>
                                        <span className="text-xs text-[var(--wc-muted)] w-16 text-right flex-shrink-0">{c.count} users</span>
                                        <span className="text-xs sm:text-sm text-[var(--wc-muted)] flex-grow truncate">{c.topic || ''}</span>
                                        {joined ? (
                                            <button onClick={() => setActiveChannel(c.name)} className="text-xs text-[var(--wc-accent)] font-bold flex-shrink-0">Switch</button>
                                        ) : (
                                            <button onClick={() => joinChannelFromList(c.name)} className="text-xs bg-[var(--forest)] text-white font-bold px-3 py-1.5 rounded-lg flex-shrink-0 hover:brightness-110">Join</button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* Desktop Context Menu */}
            {contextMenu.visible && (
                <div
                    className="fixed bg-[var(--wc-panel)] border border-[var(--wc-border)] shadow-2xl rounded-lg py-1 z-50 text-sm min-w-[150px]"
                    style={{ top: contextMenu.y, left: contextMenu.x }}
                >
                    <div className="px-3 py-1 text-xs text-[var(--wc-muted)] uppercase font-bold border-b border-[var(--wc-border)] mb-1">
                        {contextMenu.user}
                    </div>
                    <button className="w-full text-left px-4 py-1.5 hover:bg-[var(--wc-strong)] hover:text-white flex items-center gap-2" onClick={() => { queryUser(contextMenu.user!) }}>
                        <i className="fa-regular fa-comment w-4"></i> Query
                    </button>
                    <button className="w-full text-left px-4 py-1.5 hover:bg-[var(--wc-strong)] hover:text-white flex items-center gap-2" onClick={() => {
                        const who = contextMenu.user!
                        requestWhois(who)
                        setWhoisHover({ nick: who, x: contextMenu.x, y: contextMenu.y })
                        setContextMenu({ visible: false, x: 0, y: 0, user: null })
                    }}>
                        <i className="fa-solid fa-circle-info w-4"></i> Whois
                    </button>
                    <div className="h-px bg-[var(--wc-border)] my-1"></div>
                    <button className="w-full text-left px-4 py-1.5 hover:bg-[var(--wc-strong)] hover:text-white flex items-center gap-2" onClick={() => {
                        copyNickToClipboard(contextMenu.user!);
                        setContextMenu({ visible: false, x: 0, y: 0, user: null })
                    }}>
                        <i className="fa-regular fa-copy w-4"></i> Copy Nick
                    </button>
                    <button className={`w-full text-left px-4 py-1.5 hover:bg-[var(--wc-strong)] hover:text-white flex items-center gap-2 ${ignores.includes(contextMenu.user!.toLowerCase()) ? 'text-yellow-400' : ''}`} onClick={() => {
                        toggleIgnore(contextMenu.user!)
                        setContextMenu({ visible: false, x: 0, y: 0, user: null })
                    }}>
                        <i className="fa-solid fa-eye-slash w-4"></i> {ignores.includes(contextMenu.user!.toLowerCase()) ? 'Unignore' : 'Ignore'}
                    </button>
                </div>
            )}
        </div>
    )
}

function stringToColor(str: string) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 65%, 55%)`;
}
