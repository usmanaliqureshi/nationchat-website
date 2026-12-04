'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useChatContext } from '../webchat/context/ChatContext';

interface MobileNavDockProps {
    onOpenMenu: () => void;
    isMenuOpen: boolean;
}

export default function MobileNavDock({ onOpenMenu, isMenuOpen }: MobileNavDockProps) {
    const pathname = usePathname();
    const { isConnected } = useChatContext();

    const isHome = pathname === '/';
    const isNews = pathname?.startsWith('/news');
    const isExplore = pathname?.startsWith('/help') || pathname?.startsWith('/request') || pathname?.startsWith('/routing') || pathname?.startsWith('/servers');

    return (
        <nav
            aria-label="Mobile Navigation Dock"
            className="md:hidden fixed bottom-0 left-0 right-0 z-40 mobile-app-dock px-3 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+8px)] will-change-transform"
            style={{ touchAction: 'manipulation', transform: 'translateZ(0)' }}
        >
            <div className="flex items-center justify-around max-w-md mx-auto">
                {/* 1. Home */}
                <Link
                    href="/"
                    className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all active:scale-90 ${
                        isHome && !isMenuOpen
                            ? 'text-cyan-500 font-bold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                >
                    <i className="fa-solid fa-house text-lg mb-1"></i>
                    <span className="text-[10px] tracking-tight font-medium">Home</span>
                    {isHome && !isMenuOpen && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-0.5"></span>
                    )}
                </Link>

                {/* 2. News */}
                <Link
                    href="/news"
                    className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all active:scale-90 ${
                        isNews && !isMenuOpen
                            ? 'text-cyan-500 font-bold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                >
                    <i className="fa-solid fa-newspaper text-lg mb-1"></i>
                    <span className="text-[10px] tracking-tight font-medium">News</span>
                    {isNews && !isMenuOpen && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-0.5"></span>
                    )}
                </Link>

                {/* 3. Central Webchat Hero Button */}
                <Link
                    href="/webchat"
                    className="flex flex-col items-center justify-center -mt-5 px-2 active:scale-90 transition-transform group"
                    aria-label="Open Webchat"
                >
                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-tr from-sky-600 via-cyan-500 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-cyan-500/30 border-2 border-[var(--bg-main)] group-hover:scale-105 transition-transform">
                        <i className="fa-solid fa-comments text-lg"></i>
                        {isConnected && (
                            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[var(--bg-main)] rounded-full animate-pulse"></span>
                        )}
                    </div>
                    <span className="text-[10px] font-bold text-[var(--text-primary)] mt-1 tracking-tight">Chat</span>
                </Link>

                {/* 4. Explore / Help */}
                <Link
                    href="/help"
                    className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all active:scale-90 ${
                        isExplore && !isMenuOpen
                            ? 'text-cyan-500 font-bold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                >
                    <i className="fa-solid fa-compass text-lg mb-1"></i>
                    <span className="text-[10px] tracking-tight font-medium">Explore</span>
                    {isExplore && !isMenuOpen && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-0.5"></span>
                    )}
                </Link>

                {/* 5. Menu Drawer Toggle */}
                <button
                    onClick={onOpenMenu}
                    className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all active:scale-90 ${
                        isMenuOpen
                            ? 'text-cyan-500 font-bold'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                    aria-label="Toggle App Menu"
                >
                    <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-lg mb-1`}></i>
                    <span className="text-[10px] tracking-tight font-medium">Menu</span>
                    {isMenuOpen && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-0.5"></span>
                    )}
                </button>
            </div>
        </nav>
    );
}
