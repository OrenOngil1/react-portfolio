import { createContext, useState, useEffect } from 'react';
import type { Dispatch, SetStateAction, ReactNode } from 'react';

export type ThemeType = 'light' | 'dark';

export type ThemeContextType = {
    theme: ThemeType;
    setTheme: Dispatch<SetStateAction<ThemeType>>;
};

export const ThemeContext = createContext<ThemeContextType | null>(null);

type ThemeProviderProps = {
    children: ReactNode;
};

const ThemeProvider = ({ children }: Readonly<ThemeProviderProps>) => {
    const [theme, setTheme] = useState<ThemeType>(() => {
        const storedTheme = window.localStorage.getItem('data-theme');
        if (storedTheme === 'light' || storedTheme === 'dark') {
            return storedTheme;
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <ThemeContext value={{ theme, setTheme }}>
            {children}
        </ThemeContext>
    );
}

export default ThemeProvider;