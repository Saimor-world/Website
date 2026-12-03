import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import MoraGuide, { GUIDE_KEY } from './MoraGuide';

type Sight = { callback: IntersectionObserverCallback; targets: Element[] };
let sights: Sight[] = [];
const see = (id: string, visible: boolean) => act(() => {
  for (const sight of sights) for (const target of sight.targets)
    if (target.id === id || (id === 'home' && target.getAttribute('data-testid') === 'mora-guide')
      || (id === 'hero' && target.getAttribute('aria-labelledby') === 'world-title'))
      sight.callback([{ isIntersecting: visible, intersectionRatio: visible ? 1 : 0, target } as IntersectionObserverEntry], {} as IntersectionObserver);
});
const scrolled = vi.fn();

function Page({ locale = 'de' }: { locale?: 'de' | 'en' }) {
  return <>
    <section aria-labelledby="world-title"><h1 id="world-title">Saimôr</h1></section>
    <section id="system">system<MoraGuide locale={locale} /></section>
    {['unterschied', 'os', 'wahr', 'wege', 'gabe'].map(id => <section key={id} id={id}>{id}</section>)}
  </>;
}

beforeEach(() => {
  sights = []; window.localStorage.clear(); window.localStorage.setItem('cookie_consent', 'essential'); scrolled.mockClear();
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-10-29T14:00:00'));
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal('IntersectionObserver', class {
    sight: Sight;
    constructor(callback: IntersectionObserverCallback) { this.sight = { callback, targets: [] }; sights.push(this.sight); }
    observe(target: Element) { this.sight.targets.push(target); }
    unobserve() {} disconnect() {}
  });
  Element.prototype.scrollIntoView = function (this: Element) { scrolled(this.id); };
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe('MÔRA guides the homepage', () => {
  it('waits with her greeting until the cookie choice is made, unless tapped', () => {
    window.localStorage.removeItem('cookie_consent');
    const first = render(<Page />);
    expect(screen.queryByRole('status')).toBeNull();
    act(() => { window.localStorage.setItem('cookie_consent', 'essential'); window.dispatchEvent(new Event('saimor-consent-change')); });
    expect(screen.getByRole('status')).toHaveTextContent('Hallo, ich bin MÔRA.');
    first.unmount();
    window.localStorage.removeItem('cookie_consent');
    render(<Page />);
    fireEvent.click(screen.getByRole('button', { name: 'MÔRA antippen' }));
    expect(screen.getByRole('status')).toHaveTextContent('Hallo, ich bin MÔRA.');
  });

  it('greets below the hero with a real choice and nothing fixed on screen yet', () => {
    render(<Page />);
    expect(screen.getByRole('status')).toHaveTextContent('Hallo, ich bin MÔRA.');
    expect(screen.getByRole('button', { name: 'Ja, zeig mal' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Ich schau selbst' })).toBeVisible();
    see('home', false);
    expect(screen.queryByTestId('mora-guide-dock')).toBeNull();
  });

  it('starts the tour, remembers it, docks after the hero and speaks per section', () => {
    render(<Page />);
    fireEvent.click(screen.getByRole('button', { name: 'Ja, zeig mal' }));
    expect(window.localStorage.getItem(GUIDE_KEY)).toBe('tour');
    expect(scrolled).toHaveBeenCalledWith('unterschied');
    see('home', false); see('os', true);
    const dock = screen.getByTestId('mora-guide-dock');
    expect(dock).toHaveTextContent('ZU: SAIMÔR OS');
    expect(dock).toHaveTextContent('Das ist die echte Oberfläche');
    expect(screen.getByRole('link', { name: 'Demo' })).toHaveAttribute('href', '/demo');
    // The section she talks about is marked; leaving the reading line clears both marker and talk.
    expect(document.getElementById('os')).toHaveAttribute('data-mora-focus', 'true');
    expect(document.body).toHaveAttribute('data-mora-dock', 'true');
    see('os', false);
    expect(document.getElementById('os')).not.toHaveAttribute('data-mora-focus');
    expect(dock).not.toHaveTextContent('Das ist die echte Oberfläche');
    see('os', true);
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    expect(scrolled).toHaveBeenLastCalledWith('wahr');
    fireEvent.click(screen.getByRole('button', { name: 'Hinweise schließen' }));
    expect(window.localStorage.getItem(GUIDE_KEY)).toBe('quiet');
    expect(dock).not.toHaveTextContent('Das ist die echte Oberfläche');
    expect(document.getElementById('os')).not.toHaveAttribute('data-mora-focus');
  });

  it('jade MÔRA never leaves an empty hero: with a stored quiet choice she stays home while her spot is visible', () => {
    window.localStorage.setItem(GUIDE_KEY, 'quiet');
    render(<><section aria-labelledby="world-title"><h1 id="world-title">Saimôr</h1><MoraGuide locale="de" appearance="jade" /></section><section id="os">os</section></>);
    expect(screen.getByTestId('mora-guide')).toHaveAttribute('data-docked', 'false');
    expect(screen.queryByTestId('mora-guide-dock')).toBeNull();
    see('hero', false);
    expect(screen.getByTestId('mora-guide')).toHaveAttribute('data-docked', 'false');
    see('home', false);
    expect(screen.getByTestId('mora-guide-dock')).toBeInTheDocument();
    see('home', true);
    expect(screen.queryByTestId('mora-guide-dock')).toBeNull();
  });

  it('stays quiet when the visitor looks around alone, and answers a tap', () => {
    const first = render(<Page />);
    fireEvent.click(screen.getByRole('button', { name: 'Ich schau selbst' }));
    expect(screen.queryByRole('status')).toBeNull();
    // She flies to the bottom-left corner at once, while her greeting spot is still on screen, and stays there.
    expect(screen.getByTestId('mora-guide-dock')).toBeInTheDocument();
    expect(screen.getByTestId('mora-guide')).toHaveAttribute('data-phase', 'quiet');
    expect(document.body).toHaveAttribute('data-mora-dock', 'true');
    see('home', true);
    expect(screen.getByTestId('mora-guide-dock')).toBeInTheDocument();
    // Back in the hero, the corner stays empty: there she only flies through.
    see('hero', true);
    expect(screen.queryByTestId('mora-guide-dock')).toBeNull();
    see('hero', false);
    expect(screen.getByTestId('mora-guide-dock')).toBeInTheDocument();
    first.unmount();
    render(<Page />);
    expect(screen.queryByText(/Hallo, ich bin MÔRA/)).toBeNull();
    see('home', false); see('wahr', true);
    const poke = screen.getAllByRole('button', { name: 'MÔRA antippen' }).at(-1)!;
    expect(poke).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(poke);
    expect(poke).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByTestId('mora-guide-dock')).toHaveTextContent('Quelle, Lücke');
    expect(document.querySelector('[data-mood="hop"]')).not.toBeNull();
  });

  it('flies along while the page scrolls and looks the way it goes', () => {
    render(<Page />);
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { callback(0); return 1; });
    // Scroll restoration right after load is ignored; a visitor scrolling later is not.
    act(() => { window.dispatchEvent(new Event('scroll')); });
    expect(document.querySelector('[data-pixel-mora]')).not.toHaveAttribute('data-mood', 'fly');
    act(() => vi.advanceTimersByTime(800));
    act(() => { Object.defineProperty(window, 'scrollY', { value: 300, configurable: true }); window.dispatchEvent(new Event('scroll')); });
    const mora = document.querySelector('[data-pixel-mora]')!;
    expect(mora).toHaveAttribute('data-mood', 'fly');
    expect([...mora.querySelectorAll('img')].map(i => i.getAttribute('src'))).toContain('/mora/pixel/eyes_r.png');
    act(() => vi.advanceTimersByTime(500));
    expect(mora).not.toHaveAttribute('data-mood', 'fly');
  });

  it('holds still under reduced motion', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce'), media: query, addEventListener() {}, removeEventListener() {} }));
    render(<Page />);
    expect(document.querySelector('[data-pixel-mora]')).toHaveAttribute('data-still', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'MÔRA antippen' }));
    expect(document.querySelector('[data-mood="hop"]')).toBeNull();
  });

  it('sleeps at night until tapped, in English too', () => {
    vi.setSystemTime(new Date('2026-10-29T23:30:00'));
    render(<Page locale="en" />);
    expect(screen.getByRole('status')).toHaveTextContent('it’s late');
    expect(document.querySelector('[data-mood="sleep"]')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Tap MÔRA' }));
    expect(document.querySelector('[data-mood="sleep"]')).toBeNull();
    expect(screen.getByRole('status')).toHaveTextContent('Hi, I’m MÔRA.');
  });

  it('on a phone, the tour is a bottom sheet with step cards in thumb reach, not a bubble over the page', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width: 700px'), media: query, addEventListener() {}, removeEventListener() {} }));
    render(<>
      <section aria-labelledby="world-title"><h1 id="world-title">Saimôr</h1><MoraGuide locale="de" appearance="jade" /></section>
      {['unterschied', 'os', 'wahr', 'wege', 'gabe'].map(id => <section key={id} id={id}>{id}</section>)}
    </>);
    fireEvent.click(screen.getByRole('button', { name: 'Rundgang mit MÔRA' }));
    const sheet = screen.getByTestId('mora-tour-sheet');
    expect(scrolled).toHaveBeenLastCalledWith('unterschied');
    expect(sheet).toHaveTextContent('Rundgang · 1/5');
    see('home', false);
    expect(screen.queryByTestId('mora-guide-dock')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    expect(scrolled).toHaveBeenLastCalledWith('os');
    fireEvent.click(screen.getByRole('button', { name: 'Hinweise schließen' }));
    expect(screen.queryByTestId('mora-tour-sheet')).toBeNull();
  });
});
