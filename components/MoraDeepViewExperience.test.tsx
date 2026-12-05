import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import MoraDeepView from './MoraDeepView';

// eslint-disable-next-line @next/next/no-img-element
vi.mock('next/image', () => ({ default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} /> }));

beforeEach(() => window.history.replaceState(null, '', '/mora/deep-view'));
afterEach(cleanup);

describe('MÔRA Deep View: evidence, interpretation, decision', () => {
  it('lets the reader discover the conflicting approval record, before showing the interpretation', () => {
    render(<MoraDeepView locale="de" />);
    expect(screen.getByRole('heading', { name: 'Freigegeben?', level: 1 })).toBeVisible();
    expect(screen.getByText('Fiktives Beispiel · keine Live-Daten')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Beleg' })).toHaveAttribute('aria-current', 'step');
    const group = screen.getByRole('group', { name: 'Belege auswählen' });
    expect(within(group).getByRole('button', { name: 'Team-Chat' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('„Das Angebot ist freigegeben.“')).toBeVisible();
    fireEvent.click(within(group).getByRole('button', { name: 'Angebot · Version 3' }));
    expect(screen.getByText('Zur Prüfung. Freigabe steht aus.')).toBeVisible();
    expect(screen.queryByText('Eine Freigabe ist nicht belegt.')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Einordnen' }));
    expect(screen.getByRole('heading', { name: 'MÔRAs Einordnung' })).toBeVisible();
    expect(screen.getByText('Eine Freigabe ist nicht belegt.')).toBeVisible();
  });

  it('allows only local choices and resets the example', () => {
    render(<MoraDeepView locale="de" />);
    fireEvent.click(screen.getByRole('button', { name: 'Entscheidung' }));
    fireEvent.click(screen.getByRole('button', { name: 'Klärung vormerken' }));
    expect(screen.getByRole('button', { name: 'Klärung vormerken' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Nichts wurde gesendet.');
    fireEvent.click(screen.getByRole('button', { name: 'Offen lassen' }));
    expect(screen.getByRole('status')).toHaveTextContent('Die Entscheidung bleibt offen.');
    fireEvent.click(screen.getByRole('button', { name: 'Von vorn' }));
    expect(screen.getByText('„Das Angebot ist freigegeben.“')).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Entscheidung' }));
    expect(screen.getByRole('button', { name: 'Offen lassen' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('keeps the portal origin across language and the real home and product paths', () => {
    window.history.replaceState(null, '', '/mora/deep-view?from=portal');
    render(<MoraDeepView locale="de" />);
    expect(screen.getByRole('link', { name: 'Zurück zum Einstieg' })).toHaveAttribute('href', '/de#system');
    expect(screen.getByRole('link', { name: 'Switch to English' })).toHaveAttribute('href', '/en/mora/deep-view?from=portal');
    expect(screen.getByRole('link', { name: 'MÔRA im SAIMÔR OS' })).toHaveAttribute('href', '/mora#im-os');
  });

  it('returns to the product section in English and the page menu closes with Escape', () => {
    window.history.replaceState(null, '', '/en/mora/deep-view?from=mora');
    render(<MoraDeepView locale="en" />);
    expect(screen.getByRole('heading', { name: 'Approved?', level: 1 })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Back to MÔRA' })).toHaveAttribute('href', '/en/mora#deep-view');
    const nav = screen.getByRole('navigation', { name: 'Navigation' });
    const details = nav.querySelector('details')!;
    const summary = details.querySelector('summary')!;
    details.open = true;
    expect(within(nav).getByRole('link', { name: 'SAIMÔR homepage' })).toHaveAttribute('href', '/en');
    expect(within(nav).getByRole('link', { name: 'Earlier experiment' })).toHaveAttribute('href', '/en/mora/deep-view/lab');
    fireEvent.keyDown(summary, { key: 'Escape' });
    expect(details.open).toBe(false);
    expect(summary).toHaveFocus();
  });
});
