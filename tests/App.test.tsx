import { vi, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';


test('all internal href links work', async () => {
    vi.stubGlobal('matchMedia', (_query: string) => ({
        matches: false
    }));

    render(<App />);
    const ids = screen.getAllByRole('link')
                        .filter((link) => link.getAttribute('href')?.startsWith('#'))
                        .map((link) => link.getAttribute('href')!.substring(1));
    
    expect(ids).not.toHaveLength(0);
    for (const id of ids) {
        expect(document.getElementById(id), `#${id}`).not.toBeNull();
    }
});