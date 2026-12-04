export const themeConfig = {
    light: {
        // Layout
        bgMain: 'bg-[var(--bg-main)]',
        bgHeader: 'bg-[var(--feature-bg)]',
        bgPanel: 'bg-[var(--bg-alt)]', // Nicklist/Sidebar
        border: 'border-[var(--card-border)]',
        borderDim: 'border-[var(--border-color)]',

        // Text
        textPrimary: 'text-[var(--ink)] font-semibold',
        textDim: 'text-[var(--text-secondary)]',
        textInput: 'text-[var(--ink)] placeholder:text-[var(--text-secondary)]',

        // Message Colors
        msgJoin: 'text-[#2f7a58]',
        msgPart: 'text-[#7a7466]', // Parts/Quits/Kicks
        msgMode: 'text-[#2f7a58]',
        msgSelf: 'text-[var(--ink)]', // Distinct dark shade
        msgNick: 'text-[var(--ink)]', // Standard nickname color
        msgSystem: 'text-[var(--text-secondary)]', // System info text
        msgSystemBang: 'text-[var(--accent)]', // The "!" symbol

        // User List
        userOp: 'text-[#a34a36]', // Muted brick
        userVoice: 'text-[#3f7a56]', // Forest green
        userHover: 'hover:bg-[#e9e6db]',

        // Tabs
        tabActive: 'border-[var(--forest)] text-[var(--forest-ink)] bg-[var(--bg-alt)]',
        tabInactive: 'border-transparent opacity-70 hover:opacity-100 hover:bg-black/5',

        // Message Row Hover
        msgRowHover: 'hover:bg-[#efece2]',

        // Context Menu
        ctxBg: 'bg-[var(--bg-alt)] border-[var(--card-border)]',
        ctxItemHover: 'hover:bg-[var(--forest)] hover:text-white',

        // Inputs
        inputBg: 'bg-[var(--input-bg)]',
        inputBorder: 'border-[var(--card-border)]',
    },
    dark: {
        // Layout
        bgMain: 'bg-[var(--bg-main)]', // Darkest background
        bgHeader: 'bg-[var(--feature-bg)]',
        bgPanel: 'bg-[var(--bg-alt)]',
        border: 'border-[var(--card-border)]', // Strong borders
        borderDim: 'border-[var(--border-color)]', // Subtle borders

        // Text
        textPrimary: 'text-[var(--text-primary)] font-semibold',
        textDim: 'text-[var(--text-secondary)]',
        textInput: 'text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]',

        // Message Colors
        msgJoin: 'text-[#6fbf95]',
        msgPart: 'text-[#9aa6a4]',
        msgMode: 'text-[#6fbf95]',
        msgSelf: 'text-[#d7ddda]', // Matches standard text but maybe slightly different if desired
        msgNick: 'text-[#d7ddda]',
        msgSystem: 'text-[#8b9794]',
        msgSystemBang: 'text-[#45c980]',

        // User List
        userOp: 'text-[#e08a76]',
        userVoice: 'text-[#7fc79b]',
        userHover: 'hover:bg-white/10',

        // Tabs
        tabActive: 'border-[#3fa078] text-[#a7e3c4] bg-white/5',
        tabInactive: 'border-transparent opacity-70 hover:opacity-100 hover:bg-black/5',

        // Message Row Hover
        msgRowHover: 'hover:bg-white/5',

        // Context Menu
        ctxBg: 'bg-[#1a2227] border-[#2b343a]',
        ctxItemHover: 'hover:bg-[#335a47] hover:text-white',

        // Inputs
        inputBg: 'bg-black/20',
        inputBorder: 'border-[#2b343a]',
    }
}

// Helper to get current theme values
export type ThemeMode = 'light' | 'dark';
export const getTheme = (mode: ThemeMode) => themeConfig[mode];
