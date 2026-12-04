'use client';

import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
    const year = new Date().getFullYear();

    const columns: { title: string; links: { label: string; href: string }[] }[] = [
        {
            title: 'Network',
            links: [
                { label: 'Servers', href: '/servers' },
                { label: 'Webchat', href: '/webchat' },
                { label: 'Webchat Generator', href: '/generator' },
                { label: 'Routing', href: '/routing' },
            ],
        },
        {
            title: 'Community',
            links: [
                { label: 'Staff', href: '/staff' },
                { label: 'Teams', href: '/teams' },
                { label: 'Events Calendar', href: '/events' },
                { label: 'Forums', href: '/forums' },
                { label: 'News', href: '/news' },
            ],
        },
        {
            title: 'Support',
            links: [
                { label: 'Help & Guidelines', href: '/help' },
                { label: 'Requests', href: '/request' },
                { label: 'Applications', href: '/applications' },
                { label: 'Policies', href: '/policy' },
                { label: 'Contact Us', href: '/contact' },
            ],
        },
        {
            title: 'Connect',
            links: [
                { label: 'TeamSpeak', href: '/teamspeak' },
                { label: 'IdleRPG', href: '/idlerpg' },
                { label: 'X Account Login', href: '/account' },
                { label: 'Register Account', href: '/account/register' },
                { label: 'File a Complaint', href: '/account/complaints' },
            ],
        },
    ];

    return (
        <footer className="bg-[var(--footer-bg)] border-t border-[var(--border-color)] pt-14 pb-[calc(env(safe-area-inset-bottom,0px)+96px)] md:pb-8 mt-auto relative overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#3fa078]/10 blur-[120px] pointer-events-none"></div>

            <div className="nc-container relative">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-10">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2.5 mb-4 group">
                            <div className="w-8 h-8 text-[#1b3a2a] dark:text-emerald-400 group-hover:scale-105 transition-transform">
                                <Logo />
                            </div>
                            <span className="font-sans font-bold text-xl text-[var(--text-primary)] tracking-tight">
                                Nation<span className="font-extrabold text-[#1b3a2a] dark:text-emerald-400">CHAT</span>
                            </span>
                        </Link>
                        <p className="text-sm text-[var(--text-secondary)] mb-4 max-w-xs leading-relaxed">
                            The place where fun begins. An IRC network running strong since 2014 - community, gaming, and tech for everyone.
                        </p>
                        <div className="flex gap-3">
                            <a href="https://x.com/NationCHAT" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-[var(--chip-bg)] flex items-center justify-center text-[var(--text-secondary)] hover:text-white hover:bg-neon-cyan/25 hover:-translate-y-0.5 transition-all" aria-label="X / Twitter">
                                <i className="fa-brands fa-x-twitter"></i>
                            </a>
                            <a href="#" className="w-9 h-9 rounded-xl bg-[var(--chip-bg)] flex items-center justify-center text-[var(--text-secondary)] hover:text-white hover:bg-neon-purple/25 hover:-translate-y-0.5 transition-all" aria-label="Discord">
                                <i className="fa-brands fa-discord"></i>
                            </a>
                            <a href="https://www.facebook.com/NationCHAT" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-[var(--chip-bg)] flex items-center justify-center text-[var(--text-secondary)] hover:text-white hover:bg-neon-pink/25 hover:-translate-y-0.5 transition-all" aria-label="Facebook">
                                <i className="fa-brands fa-facebook-f"></i>
                            </a>
                            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-[var(--chip-bg)] flex items-center justify-center text-[var(--text-secondary)] hover:text-white hover:bg-neon-cyan/25 hover:-translate-y-0.5 transition-all" aria-label="GitHub">
                                <i className="fa-brands fa-github"></i>
                            </a>
                        </div>
                    </div>

                    {/* Link columns */}
                    {columns.map((col) => (
                        <div key={col.title}>
                            <h4 className="text-[var(--text-primary)] font-bold mb-4 text-sm uppercase tracking-wider">{col.title}</h4>
                            <ul className="space-y-2.5 text-sm">
                                {col.links.map((l) => (
                                    <li key={l.href}>
                                        <Link href={l.href} prefetch={l.href === '/idlerpg' ? false : undefined} className="text-[var(--text-secondary)] hover:text-neon-cyan transition-colors">
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-[var(--border-color)] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-[var(--text-secondary)] flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block"></span>
                        &copy; {year} NationCHAT IRC Network. All rights reserved. Est. 2014.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <Link href="/policy" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Privacy &amp; Policies</Link>
                        <Link href="/help" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">Help</Link>
                        <a href="irc://irc.nationchat.org" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">irc://irc.nationchat.org</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}