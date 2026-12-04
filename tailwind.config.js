/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
                display: ['var(--font-outfit)', 'sans-serif'],
                serif: ['var(--font-serif)', 'Newsreader', 'Georgia', 'serif'],
                mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
            },
            colors: {
                neon: {
                    purple: 'rgb(var(--nc-purple))',
                    cyan: 'rgb(var(--nc-cyan))',
                    pink: 'rgb(var(--nc-pink))',
                    green: 'rgb(var(--nc-green))',
                    yellow: 'rgb(var(--nc-yellow))',
                    red: 'rgb(var(--nc-red))',
                    blue: 'rgb(var(--nc-blue))',
                    orange: 'rgb(var(--nc-orange))',
                },
                dark: {
                    bg: 'var(--bg-main)',
                    card: 'var(--card-bg)',
                },
                border: 'var(--border-color)',
                forest: {
                    DEFAULT: 'var(--forest)',
                    hover: 'var(--forest-hover)',
                    ink: 'var(--forest-ink)',
                },
                accent: 'var(--accent)',
                line: 'var(--border-color)',
                term: {
                    bg: 'var(--term-bg)',
                    panel: 'var(--term-panel)',
                    border: 'var(--term-border)',
                    line: 'var(--term-line)',
                    text: 'var(--term-text)',
                    muted: 'var(--term-muted)',
                    live: 'var(--term-live)',
                },
            },
        },
    },
    plugins: [],
}
