import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import OsWorkspacePage from '@/components/OsWorkspacePage';

vi.mock('next/image', () => ({
  default: (props: { alt?: string }) => <img alt={props.alt ?? ''} />,
}));

afterEach(() => cleanup());

describe('OsWorkspacePage', () => {
  it('lets the German teaser switch from tab chaos to one calm overview', () => {
    render(<OsWorkspacePage locale="de" />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ein Raum statt zehn Tabs.');
    expect(screen.getByRole('link', { name: 'Den Unterschied sehen' })).toHaveAttribute('href', '#os-room');
    expect(screen.getByRole('link', { name: 'Gespräch anfragen' })).toHaveAttribute('href', '/de/kontakt');
    expect(screen.getByRole('link', { name: 'MÔRA kennenlernen' })).toHaveAttribute('href', '/mora');
    expect(screen.getByText('Postfach · 3 offen')).toBeVisible();
    expect(screen.getByText('Ohne OS liegen die Signale verstreut.')).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: 'Mit SAIMÔR OS' }));
    expect(screen.getByText('Entwurf bereit · du entscheidest')).toBeVisible();
    expect(screen.getByText('Mit SAIMÔR OS liegt alles an einem Ort. MÔRA wartet auf dein Go.')).toBeVisible();

    const room = document.getElementById('os-room');
    expect(room).toBeTruthy();
    const scrollIntoView = vi.fn();
    room!.scrollIntoView = scrollIntoView;
    fireEvent.click(screen.getByRole('link', { name: 'Den Unterschied sehen' }));
    expect(scrollIntoView).toHaveBeenCalled();
    expect(window.location.hash).toBe('#os-room');
  });

  it('keeps the English teaser and exits aligned', () => {
    render(<OsWorkspacePage locale="en" />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('One room instead of ten tabs.');
    expect(screen.getByRole('link', { name: 'Meet MÔRA' })).toHaveAttribute('href', '/en/mora');
    expect(screen.getByRole('link', { name: 'Request a conversation' })).toHaveAttribute('href', '/en/contact');

    fireEvent.click(screen.getByRole('button', { name: 'Turn the OS on' }));
    expect(screen.getByText('Draft ready · you decide')).toBeVisible();
  });
});
