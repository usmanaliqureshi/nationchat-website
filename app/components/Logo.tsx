interface LogoProps {
    className?: string;
    variant?: 'neon' | 'editorial';
}

/**
 * NationCHAT Brand Mark
 * Supports Editorial Hexagon Mark (v4) and Neon Geometric N (v3)
 */
export function Logo({ className, variant = 'editorial' }: LogoProps) {
    if (variant === 'editorial') {
        return (
            <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={className}
                aria-label="NationCHAT logo"
                role="img"
            >
                {/* Hexagon speech bubble with pin tail */}
                <path
                    d="M 24 12 L 76 12 L 95 45 L 76 78 L 36 78 L 15 93 L 19 78 L 5 45 Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                />
                {/* Message lines */}
                <line x1="30" y1="39" x2="70" y2="39" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                <line x1="30" y1="54" x2="55" y2="54" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            </svg>
        );
    }

    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-label="NationCHAT logo"
            role="img"
        >
            <defs>
                <linearGradient id="nc-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f0ff" />
                    <stop offset="45%" stopColor="#0ea5e9" />
                    <stop offset="75%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>

                <linearGradient id="nc-n-left" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="30%" stopColor="#00e5ff" />
                    <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>

                <linearGradient id="nc-n-diag" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f5ff" />
                    <stop offset="35%" stopColor="#0284c7" />
                    <stop offset="85%" stopColor="#1d4ed8" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                </linearGradient>

                <linearGradient id="nc-n-right" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#1e40af" />
                    <stop offset="50%" stopColor="#2563eb" />
                    <stop offset="85%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#67e8f9" />
                </linearGradient>

                <filter id="nc-neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0.85  0 0 0 0 1  0 0 0 0.45 0" result="glow" />
                    <feMerge>
                        <feMergeNode in="glow" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>

                <filter id="nc-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="1" dy="3" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.35" />
                </filter>
            </defs>

            {/* Dual-tail Speech Bubble Ring */}
            <path
                d="M 50 8 A 42 42 0 0 1 81 21 L 92 12 L 87 28 A 42 42 0 0 1 50 92 A 42 42 0 0 1 19 79 L 8 88 L 13 72 A 42 42 0 0 1 50 8 Z"
                fill="none"
                stroke="url(#nc-ring-grad)"
                strokeWidth="3.8"
                strokeLinejoin="round"
                filter="url(#nc-neon-glow)"
            />

            {/* Network Constellation: Upper Right */}
            <g stroke="#38bdf8" strokeWidth="1.4" opacity="0.75">
                <line x1="54" y1="25" x2="67" y2="19" />
                <line x1="67" y1="19" x2="82" y2="32" />
                <line x1="67" y1="19" x2="63" y2="38" />
            </g>
            <g fill="#00f5ff" filter="url(#nc-neon-glow)">
                <circle cx="54" cy="25" r="2.6" />
                <circle cx="67" cy="19" r="3.0" />
                <circle cx="82" cy="32" r="2.4" />
                <circle cx="63" cy="38" r="2.4" />
            </g>

            {/* Network Constellation: Lower Left */}
            <g stroke="#38bdf8" strokeWidth="1.4" opacity="0.75">
                <line x1="20" y1="46" x2="32" y2="58" />
                <line x1="32" y1="58" x2="45" y2="53" />
                <line x1="32" y1="58" x2="28" y2="73" />
            </g>
            <g fill="#00f5ff" filter="url(#nc-neon-glow)">
                <circle cx="20" cy="46" r="2.4" />
                <circle cx="32" cy="58" r="3.0" />
                <circle cx="45" cy="53" r="2.4" />
                <circle cx="28" cy="73" r="2.6" />
            </g>

            {/* 3D Geometric N Mark */}
            <g filter="url(#nc-shadow)">
                {/* Right Upward Stem */}
                <path
                    d="M 53 46 L 67 22 L 72 26 L 72 71 C 72 77 66 82 59 82 C 55 82 52 79 52 75 L 52 56 Z"
                    fill="url(#nc-n-right)"
                />

                {/* Ribbon Fold & Diagonal */}
                <path
                    d="M 31 24 C 31 18 37 16 42 20 L 69 60 C 72 65 71 71 66 75 C 61 79 55 77 51 71 L 31 38 Z"
                    fill="url(#nc-n-diag)"
                />

                {/* Left Vertical Stem (Front Bevel) */}
                <path
                    d="M 28 24 C 28 17 35 15 41 19 L 41 64 C 41 70 28 70 28 64 Z"
                    fill="url(#nc-n-left)"
                />
            </g>
        </svg>
    );
}

export default Logo;
