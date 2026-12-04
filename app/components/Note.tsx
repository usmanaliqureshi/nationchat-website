import React from 'react';

/**
 * Quiet editorial note: hairline rule on the left, no card chrome.
 */
export default function Note({ children }: { children: React.ReactNode }) {
    return (
        <div className="border-l-2 border-[var(--forest)] pl-[18px] py-[2px] text-[14px] leading-[24px] text-[var(--text-secondary)]">
            {children}
        </div>
    );
}
