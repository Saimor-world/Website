import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import MoraRoom from './MoraRoom';

beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const press = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));

describe('Begegnung mit MÔRA', () => {
  it('legt zwei Dinge vor und zeigt nach jeder Wahl, wen sie erreicht', () => {
    render(<MoraRoom locale="de" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Guten Morgen, ich bin MÔRA.');
    press('Zeig mir das erste');
    expect(screen.getByText('„Bin krank, ich schaffe es heute nicht.“')).toBeInTheDocument();
    press(/Auf morgen legen/);
    expect(screen.getAllByRole('listitem').map((item) => within(item).getByText(/Familie Berger|Jonas/, { selector: 'strong' }).textContent)).toEqual(['Familie Berger', 'Jonas']);
    press('Und das zweite?');
    press(/Ich mache es fertig/);
    press('War das alles?');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ja. Lea kann schlafen.');
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByRole('link', { name: 'Mit uns sprechen' })).toHaveAttribute('href', '/de/kontakt');
    press('Anders entscheiden');
    press(/Jonas fährt/);
    expect(screen.getByText(/Heute kommt Jonas statt Lea/)).toBeInTheDocument();
  });

  it('sagt Kunden nicht, dass jemand krank ist, und nennt das Beispiel ein Beispiel', () => {
    for (const locale of ['de', 'en'] as const) {
      render(<MoraRoom locale={locale} />);
      expect(screen.getByText(locale === 'de' ? /erfundenen Namen/ : /invented names/)).toBeInTheDocument();
      press(locale === 'de' ? 'Zeig mir das erste' : 'Show me the first');
      press(locale === 'de' ? /Auf morgen legen/ : /Move it to tomorrow/);
      const customer = screen.getByText(locale === 'de' ? 'Familie Berger' : 'Berger family').closest('li');
      expect(customer).not.toHaveTextContent(/krank|ill\b/);
      cleanup();
    }
  });
});
