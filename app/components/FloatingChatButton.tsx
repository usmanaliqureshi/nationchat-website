'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useChatContext } from '../webchat/context/ChatContext'
import { ChatBubbleIcon } from './icons'

export default function FloatingChatButton() {
    const { isConnected, nick } = useChatContext();
    const pathname = usePathname();

    // Only show if connected and NOT on the webchat page
    if (!isConnected || pathname === '/webchat') return null;

    return (
        <Link
            href="/webchat"
            className="hidden md:flex fixed bottom-6 right-6 z-50 items-center gap-3 px-4 py-3 bg-[#1c362b] text-white rounded-full shadow-[0_18px_40px_-16px_rgba(12,20,16,0.55)] border border-white/10 hover:bg-[#24463a] transition-all group scale-100 hover:scale-105"
        >
            <div className="relative">
                <div className="w-3 h-3 bg-[#45c980] rounded-full shadow-[0_0_8px_rgba(69,201,128,0.6)] animate-pulse"></div>
            </div>
            <div className="flex flex-col leading-none">
                <span className="text-[10px] text-[#9fb3ab] font-bold uppercase tracking-wider">Online as</span>
                <span className="font-bold text-sm tracking-wide">{nick}</span>
            </div>
            <ChatBubbleIcon className="ml-1 w-[18px] h-[18px] text-[#7fd0a8] group-hover:text-[#a5e3c3]" />
        </Link>
    )
}
