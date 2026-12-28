import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import OsWorkspacePage from '@/components/OsWorkspacePage';

vi.mock('next/image', () => ({
  default: (props: { alt?: string }) => <img alt={props.alt ?? ''} />,
}));

afterEach(() => cleanup());

describe('OsWorkspacePage', () => {
  it('guides the German experience through four acts and keeps the exits', () => {
    render(<OsWorkspacePage locale="de" />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Alles gleichzeitig. Nie ganz da.');
    fireEvent.click(screen.getByRole('button', { name: 'Eintreten' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Und plötzlich wird es still.');

    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Du musst nichts suchen. Es ist schon da.');

    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('SAIMÔR OS.');
    expect(screen.getByText('Ein anderes Gefühl von Arbeit.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Gespräch' })).toHaveAttribute('href', '/de/kontakt');
    expect(screen.getByRole('link', { name: 'MÔRA' })).toHaveAttribute('href', '/mora');

    fireEvent.click(screen.getByRole('button', { name: 'Nochmal' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Alles gleichzeitig. Nie ganz da.');
  });

  it('keeps the English acts and exits aligned', () => {
    render(<OsWorkspacePage locale="en" />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Everything at once. Never fully here.');
    fireEvent.click(screen.getByRole('button', { name: 'Enter' }));
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('SAIMÔR OS.');
    expect(screen.getByRole('link', { name: 'Talk' })).toHaveAttribute('href', '/en/contact');
    expect(screen.getByRole('link', { name: 'MÔRA' })).toHaveAttribute('href', '/en/mora');
  });
});
