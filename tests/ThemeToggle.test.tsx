import { vi, beforeEach, afterEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ThemeProvider from '../src/ThemeContext';
import ThemeToggle from '../src/components/ThemeToggle/ThemeToggle';


beforeEach(() => {
    vi.stubGlobal('matchMedia', vi.fn((_query: string) => ({
        matches: false
    })));
    localStorage.clear();
});


afterEach(() => {
    vi.unstubAllGlobals();
});


describe('Theme startup', () => {
    it('has no theme in localStorage, OS has light theme, should have light theme', async () => {
        render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
        const toggle = screen.getByRole('switch', { name: 'Dark theme' });

        expect(toggle).toHaveAttribute('aria-checked', 'false');
        expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    });

    it('has no theme in localStorage, OS has dark theme, should have dark theme', async () => {
        vi.stubGlobal('matchMedia', (_query: string) => ({
            matches: true
        }));

        render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
        const toggle = screen.getByRole('switch', { name: 'Dark theme' });

        expect(toggle).toHaveAttribute('aria-checked', 'true');
        expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    });

    it("has light theme in localStorage, OS has dark theme, should have light theme", async () => {
        vi.stubGlobal('matchMedia', vi.fn((_query: string) => ({
            matches: true
        })));
        localStorage.setItem('data-theme', 'light');

        render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
        const toggle = screen.getByRole('switch', { name: 'Dark theme' });

        expect(toggle).toHaveAttribute('aria-checked', 'false');
        expect(document.documentElement).toHaveAttribute('data-theme', 'light');
        expect(window.matchMedia).not.toHaveBeenCalled();
    })

    it('has dark theme in localStorage, OS has light theme, should have dark theme', async () => {
        localStorage.setItem('data-theme', 'dark');

        render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
        const toggle = screen.getByRole('switch', { name: 'Dark theme' });

        expect(toggle).toHaveAttribute('aria-checked', 'true');
        expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
        expect(window.matchMedia).not.toHaveBeenCalled();
    });

    it('has no theme in storage from before, OS used to have light, now says dark, should have dark theme', async () => {
        const { unmount } = render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
        unmount();
        vi.stubGlobal('matchMedia', vi.fn((_query: string) => ({
            matches: true
        })));
        render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
        const toggle = screen.getByRole('switch', { name: 'Dark theme' });

        expect(toggle).toHaveAttribute('aria-checked', 'true');
        expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    });
});

describe('Toggle theme', () => {
    it('toggles from light to dark', async () => {
        const user = userEvent.setup();

        render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
        const toggle = screen.getByRole('switch', { name: 'Dark theme' });
        await user.click(toggle);

        expect(toggle).toHaveAttribute('aria-checked', 'true');
        expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
        expect(localStorage.getItem('data-theme')).toBe('dark')
    });

    it('toggles from light to dark and back again to light', async () => {
        const user = userEvent.setup();

        render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
        const toggle = screen.getByRole('switch', { name: 'Dark theme' });
        await user.click(toggle);
        await user.click(toggle);

        expect(toggle).toHaveAttribute('aria-checked', 'false');
        expect(document.documentElement).toHaveAttribute('data-theme', 'light');
        expect(localStorage.getItem('data-theme')).toBe('light');
    })
});