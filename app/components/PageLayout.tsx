'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import FloatingChatButton from './FloatingChatButton';
import MobileNavDock from './MobileNavDock';
import MobileDrawer from './MobileDrawer';

export default function PageLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isWebchat = pathname?.startsWith('/webchat');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    if (isWebchat) {
        return <>{children}</>;
    }

    return (
        <>
            <Header
                onOpenMenu={() => setMobileMenuOpen(o => !o)}
                isMenuOpen={mobileMenuOpen}
            />
            <div className="flex-1 pt-[var(--nc-header-h)] pb-[calc(env(safe-area-inset-bottom,0px)+4.5rem)] md:pb-0">
                {children}
            </div>
            <Footer />
            <FloatingChatButton />
            <MobileNavDock
                onOpenMenu={() => setMobileMenuOpen(o => !o)}
                isMenuOpen={mobileMenuOpen}
            />
            <MobileDrawer
                isOpen={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
            />
        </>
    );
}
