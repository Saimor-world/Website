import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import OsWorkspacePage from '@/components/OsWorkspacePage';

vi.mock('next/image', () => ({
  default: (props: { alt?: string }) => <img alt={props.alt ?? ''} />,
}));

afterEach(() => cleanup());

describe('OsWorkspacePage', () => {
  it('teases the German room and keeps real exits', () => {
    render(<OsWorkspacePage locale="de" />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Der Faden\s*bleibt\./);
    expect(screen.getByRole('link', { name: 'Weiter in den Raum' })).toHaveAttribute('href', '#os-room');
    expect(screen.getByRole('link', { name: 'Einen Vorgang halten' })).toHaveAttribute('href', '#os-workflow');
    expect(screen.getByRole('link', { name: 'MÔRA kennenlernen' })).toHaveAttribute('href', '/mora');
    expect(screen.getByRole('link', { name: 'Gespräch vereinbaren' })).toHaveAttribute('href', '/de/kontakt');
    expect(screen.getByRole('link', { name: 'Wissen' })).toHaveAttribute('href', '/de/einstieg');

    fireEvent.click(screen.getByRole('button', { name: 'Hofeingang' }));
    expect(screen.getByText('Die neuere Spur liegt neben der älteren.')).toBeVisible();
    expect(screen.getByTestId('mora-mission')).toBeInTheDocument();

    const workflow = document.getElementById('os-workflow');
    expect(workflow).toBeTruthy();
    const scrollIntoView = vi.fn();
    workflow!.scrollIntoView = scrollIntoView;
    fireEvent.click(screen.getByRole('link', { name: 'Einen Vorgang halten' }));
    expect(scrollIntoView).toHaveBeenCalled();
    expect(window.location.hash).toBe('#os-workflow');
  });

  it('keeps the English room and exits aligned', () => {
    render(<OsWorkspacePage locale="en" />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/The thread\s*remains\./);
    expect(screen.getByRole('link', { name: 'Meet MÔRA' })).toHaveAttribute('href', '/en/mora');
    expect(screen.getByRole('link', { name: 'Book a conversation' })).toHaveAttribute('href', '/en/contact');
    expect(screen.getByRole('link', { name: 'Knowledge' })).toHaveAttribute('href', '/en/entry');

    fireEvent.click(screen.getByRole('button', { name: 'courtyard' }));
    expect(screen.getByText('The newer trace sits beside the older one.')).toBeVisible();
  });
});
