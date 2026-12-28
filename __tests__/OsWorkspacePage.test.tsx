import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import OsWorkspacePage from '@/components/OsWorkspacePage';

let play: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => undefined);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const phase = () => document.querySelector('[data-os-room]')?.getAttribute('data-os-phase');
const film = () => document.querySelector('video') as HTMLVideoElement;

describe('OsWorkspacePage', () => {
  it('waits quietly, flies on one click and ends in the ship', async () => {
    render(<OsWorkspacePage locale="de" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Deine Firma ist schon wach.');
    expect(play).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Eintreten' }));
    expect(phase()).toBe('flug');
    expect(film().muted).toBe(false);
    expect(document.documentElement.dataset.osFlug).toBe('1');
    expect(screen.queryByRole('link', { name: 'Gespräch' })).toBeNull();

    await act(async () => { fireEvent.ended(film()); });
    expect(phase()).toBe('schiff');
    expect(document.documentElement.dataset.osFlug).toBeUndefined();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('SAIMÔR');
    expect(screen.getByText('Guten Morgen. Zwei Dinge brauchen dich.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Gespräch' })).toHaveAttribute('href', '/de/kontakt');
    expect(screen.getByRole('link', { name: 'Zu MÔRA' })).toHaveAttribute('href', '/mora');

    fireEvent.click(screen.getByRole('button', { name: 'Noch einmal' }));
    expect(phase()).toBe('flug');
  });

  it('keeps flying without sound when the browser refuses it, and Escape goes straight to the ship', async () => {
    play.mockRejectedValueOnce(new Error('NotAllowedError'));
    render(<OsWorkspacePage locale="en" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Your company is already awake.');
    await act(async () => { fireEvent.wheel(window, { deltaY: 60 }); });
    expect(phase()).toBe('flug');
    expect(film().muted).toBe(true);
    expect(screen.getByRole('button', { name: 'Sound on' })).toBeInTheDocument();

    await act(async () => { fireEvent.keyDown(window, { key: 'Escape' }); });
    expect(phase()).toBe('schiff');
    expect(screen.getByRole('link', { name: 'Talk' })).toHaveAttribute('href', '/en/contact');
    expect(screen.getByRole('link', { name: 'Go to MÔRA' })).toHaveAttribute('href', '/en/mora');
  });
});
