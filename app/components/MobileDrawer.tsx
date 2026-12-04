'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import Logo from './Logo';

interface MobileDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();

    // Lock body scrolling when drawer is open.
    // The drawer only exists below md (768px), if the viewport is wider, or becomes
    // wider while the drawer is open (e.g. mobile -> desktop resize), the panel is
    // display:none, so the page must never stay scroll-locked in that state.
    useEffect(() => {
        const mq = window.matchMedia('(max-width: 767px)');
        const apply = () => {
            const lock = isOpen && mq.matches;
            document.body.style.overflow = lock ? 'hidden' : '';
            document.body.style.touchAction = lock ? 'none' : '';
        };
        apply();
        mq.addEventListener('change', apply);
        return () => {
            mq.removeEventListener('change', apply);
            document.body.style.overflow = '';
            document.body.style.touchAction = '';
        };
    }, [isOpen]);

    // Close on route navigation
    useEffect(() => {
        if (isOpen) {
            onClose();
        }
    }, [pathname]);

    const sections = [
        {
            title: 'Communication & Chat',
            icon: 'fa-comments',
            items: [
                { label: 'Live Webchat', href: '/webchat', icon: 'fa-comments', badge: 'Live' },
                { label: 'Webchat Generator', href: '/generator', icon: 'fa-wand-magic-sparkles' },
                { label: 'Help Channels', href: '/help-channel', icon: 'fa-hashtag' },
                { label: 'Command Aliases', href: '/aliases', icon: 'fa-at' },
            ],
        },
        {
            title: 'Network & Infrastructure',
            icon: 'fa-network-wired',
            items: [
                { label: 'IRC Servers', href: '/servers', icon: 'fa-server' },
                { label: 'Server Routing', href: '/routing', icon: 'fa-diagram-project' },
                { label: 'Network Statistics', href: '/stats', icon: 'fa-chart-line' },
                { label: 'Network Policy', href: '/network-policy', icon: 'fa-shield-halved' },
            ],
        },
        {
            title: 'Support & Requests',
            icon: 'fa-handshake-angle',
            items: [
                { label: 'Help Documentation', href: '/help', icon: 'fa-book' },
                { label: 'Request Desk (vHost/BNC)', href: '/request', icon: 'fa-hand' },
                { label: 'Dedicated BNC', href: '/request/bnc', icon: 'fa-cube' },
                { label: 'Staff & Server Applications', href: '/applications', icon: 'fa-file-signature' },
                { label: 'Contact Support', href: '/contact', icon: 'fa-envelope' },
            ],
        },
        {
            title: 'Community & Gaming',
            icon: 'fa-heart',
            items: [
                { label: 'Latest News', href: '/news', icon: 'fa-newspaper' },
                { label: 'Community Forums', href: '/forums', icon: 'fa-comments' },
                { label: 'Events Calendar', href: '/events', icon: 'fa-calendar-days' },
                { label: 'TeamSpeak Server', href: '/teamspeak', icon: 'fa-headset' },
                { label: 'IdleRPG Bot Game', href: '/idlerpg', icon: 'fa-dice-d6' },
            ],
        },
        {
            title: 'Team & Staff',
            icon: 'fa-users',
            items: [
                { label: 'Network Staff', href: '/staff', icon: 'fa-users' },
                { label: 'Staff Teams', href: '/teams', icon: 'fa-layer-group' },
                { label: 'Admin Tools', href: '/admin-tools', icon: 'fa-toolbox' },
            ],
        },
        {
            title: 'CService Account',
            icon: 'fa-user-astronaut',
            items: [
                { label: 'Web Login', href: '/account', icon: 'fa-right-to-bracket' },
                { label: 'Register Account', href: '/account/register', icon: 'fa-user-plus' },
                { label: 'Reset Password', href: '/account/forgot', icon: 'fa-key' },
                { label: 'Complaints Desk', href: '/account/complaints', icon: 'fa-flag' },
            ],
        },
    ];

    return (
        <div
            className={`md:hidden fixed inset-0 z-50 transition-opacity duration-200 ${
                isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            }`}
            aria-hidden={!isOpen}
        >
            {/* Backdrop overlay - no heavy blur filter for 120fps GPU performance */}
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/55"
                style={{ touchAction: 'none' }}
                aria-label="Close menu"
            />

            {/* Slide-over Drawer Panel with hardware-accelerated transform */}
            <aside
                className={`absolute top-0 right-0 w-[84vw] max-w-[340px] h-full bg-[var(--bg-main)] text-[var(--text-primary)] border-l border-[var(--border-color)] flex flex-col shadow-2xl transition-transform duration-250 ease-out will-change-transform ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
                style={{
                    WebkitOverflowScrolling: 'touch',
                }}
            >
                {/* Drawer Header */}
                <div className="px-5 py-4 border-b border-[var(--border-color)] flex items-center justify-between gap-3 bg-[var(--card-bg)] shrink-0">
                    <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
                        <div className="w-8 h-8">
                            <Logo />
                        </div>
                        <span className="font-display font-bold text-lg text-[var(--text-primary)] tracking-wide">
                            Nation<span className="text-[var(--accent)]">CHAT</span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-1.5">
                        <button
                            onClick={toggleTheme}
                            className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--chip-bg)] active:scale-95 transition-all"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'dark' ? (
                                <i className="fa-solid fa-sun text-yellow-400 text-sm"></i>
                            ) : (
                                <i className="fa-solid fa-moon text-[var(--text-secondary)] text-sm"></i>
                            )}
                        </button>
                        <button
                            onClick={onClose}
                            className="w-9 h-9 rounded-xl flex items-center justify-center text-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--chip-bg)] active:scale-95 transition-all"
                            aria-label="Close Menu"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>

                {/* Quick Connect Banner */}
                <div className="px-5 py-3 bg-[var(--feature-bg)] border-b border-[var(--border-color)] shrink-0">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">IRC Network</div>
                            <div className="text-xs font-semibold text-[var(--text-primary)]">irc.nationchat.org</div>
                        </div>
                        <Link
                            href="/webchat"
                            onClick={onClose}
                            className="px-3.5 py-1.5 rounded-[8px] bg-[var(--forest)] hover:bg-[var(--forest-hover)] text-[#f4f7f4] text-xs font-semibold active:scale-90 transition-all"
                        >
                            Connect
                        </Link>
                    </div>
                </div>

                {/* Scrollable Navigation Sections */}
                <div
                    className="flex-1 overflow-y-auto px-4 py-3 space-y-4"
                    style={{ overscrollBehavior: 'contain' }}
                >
                    {sections.map((section) => (
                        <div key={section.title}>
                            <div className="font-mono text-[10.5px] font-semibold text-[var(--text-secondary)] uppercase tracking-[0.14em] px-2 mb-1.5 flex items-center gap-2">
                                <i className={`fa-solid ${section.icon} text-xs text-[var(--accent)]`}></i>
                                <span>{section.title}</span>
                            </div>
                            <div className="space-y-0.5">
                                {section.items.map((item) => {
                                    const active = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            prefetch={item.href === '/idlerpg' ? false : undefined}
                                            onClick={onClose}
                                            className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all active:scale-[0.98] ${
                                                active
                                                    ? 'bg-[var(--feature-bg)] text-[var(--forest)] font-semibold'
                                                    : 'text-[var(--text-primary)] hover:bg-[var(--chip-bg)]'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <i className={`fa-solid ${item.icon} w-4 text-center text-xs opacity-75`}></i>
                                                <span>{item.label}</span>
                                            </div>
                                            {item.badge && (
                                                <span className="px-2 py-0.5 text-[10px] font-bold bg-[var(--chip-bg)] text-[var(--accent)] rounded-full">
                                                    {item.badge}
                                                </span>
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Safe area padding at drawer bottom */}
                <div className="shrink-0 pb-[calc(env(safe-area-inset-bottom,0px)+12px)]" />
            </aside>
        </div>
    );
}
