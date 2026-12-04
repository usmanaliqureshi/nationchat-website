'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeProvider';
import Logo from './Logo';
import { useState, useEffect, useRef } from 'react';

interface DropItem {
    label: string;
    href: string;
    icon?: string;
}

/**
 * Editorial header (redesign): dark-green utility strip on top, cream nav row
 * below with a serif word-mark, four grouped destinations and the dark
 * "Open Webchat" call to action.
 */
const dropdowns: { label: string; items: DropItem[] }[] = [
    {
        label: 'Network',
        items: [
            { label: 'Servers', href: '/servers', icon: 'fa-server' },
            { label: 'Network Routing', href: '/routing', icon: 'fa-diagram-project' },
            { label: 'Command Aliases', href: '/aliases', icon: 'fa-at' },
            { label: 'Network Policy', href: '/network-policy', icon: 'fa-shield-halved' },
            { label: 'Network Statistics', href: '/stats', icon: 'fa-chart-line' },
            { label: 'Staff', href: '/staff', icon: 'fa-users' },
        ],
    },
    {
        label: 'Services',
        items: [
            { label: 'Live Webchat', href: '/webchat', icon: 'fa-comments' },
            { label: 'Webchat Generator', href: '/generator', icon: 'fa-wand-magic-sparkles' },
            { label: 'Webchat Embed', href: '/webchat-embed', icon: 'fa-code' },
            { label: 'Free ZNC Bouncer', href: '/request/bnc', icon: 'fa-cube' },
            { label: 'X Account Login', href: '/account', icon: 'fa-right-to-bracket' },
            { label: 'Register Account', href: '/account/register', icon: 'fa-user-plus' },
        ],
    },
    {
        label: 'Community',
        items: [
            { label: 'News', href: '/news', icon: 'fa-newspaper' },
            { label: 'Forums', href: '/forums', icon: 'fa-comments' },
            { label: 'Events Calendar', href: '/events', icon: 'fa-calendar-days' },
            { label: 'Teams', href: '/teams', icon: 'fa-layer-group' },
            { label: 'TeamSpeak', href: '/teamspeak', icon: 'fa-headset' },
            { label: 'IdleRPG', href: '/idlerpg', icon: 'fa-dice-d6' },
            { label: 'Help & Guidelines', href: '/help', icon: 'fa-book' },
            { label: 'Contact Us', href: '/contact', icon: 'fa-envelope' },
        ],
    },
];

function isActive(pathname: string, href: string) {
    return pathname === href || pathname.startsWith(href + '/') || (href !== '/' && pathname.startsWith(href));
}

export default function Header({
    onOpenMenu,
    isMenuOpen,
}: {
    onOpenMenu?: () => void;
    isMenuOpen?: boolean;
}) {
    const { theme, toggleTheme } = useTheme();
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [localMobileOpen, setLocalMobileOpen] = useState(false);
    const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
    const navRef = useRef<HTMLElement>(null);

    const mobileOpen = onOpenMenu !== undefined ? !!isMenuOpen : localMobileOpen;
    const toggleMobile = onOpenMenu || (() => setLocalMobileOpen(o => !o));

    useEffect(() => {
        setMounted(true);
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setLocalMobileOpen(false);
        setMobileDropdown(null);
    }, [pathname]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setLocalMobileOpen(false);
            }
        };
        document.addEventListener('click', handler);
        return () => document.removeEventListener('click', handler);
    }, []);

    const navLink = (active: boolean) =>
        `px-3 xl:px-[30px] py-2 text-[15px] xl:text-[15.5px] font-medium transition-colors whitespace-nowrap ${
            active
                ? 'text-[var(--ink)]'
                : 'text-[var(--ink)]/88 hover:text-[var(--forest)]'
        }`;

    if (!mounted) return null;

    return (
        <header
            ref={navRef}
            className={`fixed w-full top-0 z-50 bg-[var(--bg-main)]/95 backdrop-blur-md border-b border-[var(--border-color)] transition-shadow duration-300 ${
                scrolled ? 'shadow-[0_10px_30px_-18px_rgba(14,20,23,0.35)]' : ''
            }`}
        >
            {/* ===== Utility strip ===== */}
            <div className="bg-[var(--forest)] text-white/85">
                <div className="nc-container">
                    <div className="h-11 flex items-center justify-between text-[11.5px] font-medium uppercase tracking-[0.14em]">
                        <span className="whitespace-nowrap">Online since 2014</span>
                        <div className="hidden sm:flex items-center gap-3.5 md:gap-4">
                            <span>IPv4 + IPv6</span>
                            <span className="text-white/40">·</span>
                            <span>TLS encryption</span>
                            <span className="text-white/40">·</span>
                            <span>3 global regions</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== Main navigation row ===== */}
            <div className="nc-container">
                <div className="h-16 md:h-[85px] flex items-center gap-3">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 md:gap-[22px] group shrink-0">
                        <div className="w-9 h-9 md:w-[46px] md:h-[46px] text-[var(--icon-green)] group-hover:scale-[1.04] transition-transform">
                            <Logo />
                        </div>
                        <span className="font-serif text-[22px] md:text-[32px] leading-none tracking-[-0.015em] text-[var(--text-primary)]">
                            <span className="font-medium">Nation</span><span className="font-bold">CHAT</span>
                        </span>
                    </Link>

                    {/* Desktop nav, Network · Services · Servers · Community */}
                    <nav className="hidden lg:flex items-center ml-auto mr-1 xl:mr-[20px]">
                        {[dropdowns[0], dropdowns[1]].map((dd) => (
                            <div key={dd.label} className="relative group">
                                <button className={`${navLink(false)} flex items-center`} aria-haspopup="true">
                                    <span>{dd.label}</span>
                                    <i className="fa-solid fa-chevron-down ml-[6px] text-[9px] opacity-50 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true"></i>
                                </button>
                                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 translate-y-1 transition-all duration-200 z-50">
                                    <div className="bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl p-2 min-w-[232px] shadow-[0_24px_48px_-24px_rgba(14,20,23,0.35)]">
                                        {dd.items.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                prefetch={item.href === '/idlerpg' ? false : undefined}
                                                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive(pathname, item.href)
                                                    ? 'bg-[var(--chip-bg)] text-[var(--forest)] dark:text-emerald-400 font-semibold'
                                                    : 'text-[var(--text-primary)] hover:bg-[var(--chip-bg)]'}`}
                                            >
                                                <i className={`fa-solid ${item.icon} w-4 text-center text-[12px] opacity-60`}></i>
                                                <span>{item.label}</span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}

                        <Link href="/servers" className={navLink(isActive(pathname, '/servers'))}>
                            Servers
                        </Link>

                        <div className="relative group">
                            <button className={`${navLink(false)} flex items-center`} aria-haspopup="true">
                                <span>{dropdowns[2].label}</span>
                                <i className="fa-solid fa-chevron-down ml-[6px] text-[9px] opacity-50 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true"></i>
                            </button>
                            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 translate-y-1 transition-all duration-200 z-50">
                                <div className="bg-[var(--bg-main)] border border-[var(--border-color)] rounded-xl p-2 min-w-[232px] shadow-[0_24px_48px_-24px_rgba(14,20,23,0.35)]">
                                    {dropdowns[2].items.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            prefetch={item.href === '/idlerpg' ? false : undefined}
                                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive(pathname, item.href)
                                                ? 'bg-[var(--chip-bg)] text-[var(--forest)] dark:text-emerald-400 font-semibold'
                                                : 'text-[var(--text-primary)] hover:bg-[var(--chip-bg)]'}`}
                                        >
                                            <i className={`fa-solid ${item.icon} w-4 text-center text-[12px] opacity-60`}></i>
                                            <span>{item.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* Right actions */}
                    <div className="flex items-center gap-1 md:gap-1.5 ml-auto lg:ml-0">
                        <button
                            onClick={toggleTheme}
                            className="w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--chip-bg)] transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark'
                                ? <i className="fa-solid fa-sun text-amber-400 text-sm"></i>
                                : <i className="fa-solid fa-moon text-[var(--icon-green)] text-sm"></i>}
                        </button>

                        <Link
                            href="/webchat"
                            className="hidden md:inline-flex items-center gap-[9px] h-[42px] px-[26px] rounded-[9px] bg-[var(--forest-ink)] hover:bg-[var(--forest-hover)] text-[#f4f7f4] text-[15px] font-semibold transition-colors"
                        >
                            <span>Open Webchat</span>
                            <span className="text-[13px] opacity-80">↗</span>
                        </Link>

                        <button
                            onClick={toggleMobile}
                            className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-lg text-[var(--text-primary)] hover:bg-[var(--chip-bg)] transition-colors"
                            aria-label="Open menu"
                        >
                            <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
                        </button>
                    </div>
                </div>
            </div>

            {/* Legacy mobile accordion dropdown only if onOpenMenu is not provided */}
            {!onOpenMenu && (
                <div className={`lg:hidden overflow-hidden transition-all duration-300 border-t border-[var(--border-color)] bg-[var(--bg-main)] ${mobileOpen ? 'max-h-[calc(100vh-4rem)] overflow-y-auto' : 'max-h-0'}`}>
                    <div className="container mx-auto px-4 py-4 space-y-1">
                        <Link href="/" className="flex items-center gap-3 px-3 py-3 rounded-xl font-semibold text-[var(--text-primary)] hover:bg-[var(--chip-bg)]">
                            <i className="fa-solid fa-house w-5 text-center text-[var(--forest)]"></i> Home
                        </Link>

                    {dropdowns.map((dd) => (
                        <div key={dd.label} className="rounded-xl overflow-hidden">
                            <button
                                onClick={() => setMobileDropdown(m => (m === dd.label ? null : dd.label))}
                                className="w-full flex items-center justify-between px-3 py-3 rounded-xl font-semibold text-[var(--text-primary)] hover:bg-[var(--chip-bg)]"
                            >
                                <span className="flex items-center gap-3">
                                    <i className="fa-solid fa-circle-dot w-5 text-center opacity-70"></i>
                                    {dd.label}
                                </span>
                                <i className={`fa-solid fa-chevron-down text-xs opacity-60 transition-transform ${mobileDropdown === dd.label ? 'rotate-180' : ''}`}></i>
                            </button>
                            <div className={`overflow-hidden transition-all duration-200 ${mobileDropdown === dd.label ? 'max-h-72' : 'max-h-0'}`}>
                                <div className="pl-10 pb-2 space-y-0.5">
                                    {dd.items.map((item) => (
                                        <Link key={item.href} href={item.href} prefetch={item.href === '/idlerpg' ? false : undefined} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--text-primary)] opacity-80 hover:opacity-100 hover:bg-[var(--chip-bg)]">
                                            <i className={`fa-solid ${item.icon} w-4 text-center text-[11px] opacity-60`}></i>
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}

                    <Link href="/webchat" className="flex items-center justify-center gap-2 mt-2 px-3 py-3 rounded-xl btn-primary font-semibold">
                        <i className="fa-solid fa-comment-dots"></i> Open Webchat
                    </Link>
                </div>
            </div>
            )}
        </header>
    );
}
