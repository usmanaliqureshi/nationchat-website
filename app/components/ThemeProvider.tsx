'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>('dark');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Check localStorage first
        const savedTheme = localStorage.getItem('nationchat-theme') as Theme;
        if (savedTheme) {
            setTheme(savedTheme);
        } else {
            // Check Timezone: 6 AM to 6 PM is light, else dark
            const hour = new Date().getHours();
            const isDayTime = hour >= 6 && hour < 18;
            setTheme(isDayTime ? 'light' : 'dark');
        }
    }, []);

    useEffect(() => {
        if (!mounted) return;

        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);

        localStorage.setItem('nationchat-theme', theme);
    }, [theme, mounted]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    // Prevent hydration mismatch by rendering nothing until mounted
    // Or render with default (dark) but might cause flash. 
    // Better to render children but with a key to force re-render if needed? 
    // Actually, simply adding the class to HTML tag in useEffect is fine for hydration.
    // We just return children.

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
