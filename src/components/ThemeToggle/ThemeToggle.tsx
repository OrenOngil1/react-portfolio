import { use } from 'react';
import { ThemeContext } from '../../ThemeContext';
import './ThemeToggle.css';

/* Both icons are always in the DOM; CSS shows whichever matches aria-checked.
   They need no aria-hidden - descendants of role="switch" are presentational. */
const MoonIcon = () => (
    <svg className="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
);

const SunIcon = () => (
    <svg className="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
);

const ThemeToggle = () => {
    const theme = use(ThemeContext);
    const isDark = theme?.theme === 'dark';

    const onClick = () => {
        const newTheme = isDark ? 'light' : 'dark';
        window.localStorage.setItem('data-theme', newTheme);
        theme?.setTheme(newTheme);
    }

    return (
        <button
            className="theme-toggle"
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Dark theme"
            onClick={onClick}
        >
            <span className="theme-toggle__thumb">
                <MoonIcon />
                <SunIcon />
            </span>
        </button>
    );
}

export default ThemeToggle;
