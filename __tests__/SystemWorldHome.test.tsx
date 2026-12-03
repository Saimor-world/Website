import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SystemWorldHome from '@/components/SystemWorldHome';
import ContextExplorer from '@/components/ContextExplorer';
import WorkdayPreview from '@/components/WorkdayPreview';
import YoriRoomPreview from '@/components/YoriRoomPreview';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: () => {}, prefetch: () => {} }), usePathname: () => '/de' }));
vi.mock('next/image', () => ({
  default: ({ alt = '', ...props }: any) => <img alt={alt} {...props} />,
}));

afterEach(cleanup);

describe('SystemWorldHome', () => {
  it('tells one story in order: hero, difference, OS proof, but true?, ways, gift', () => {
    const { container } = render(<SystemWorldHome locale="de" />);
    const hero = container.querySelector('#world-title')?.closest('section');
    const order = [hero, ...['#unterschied', '#os', '#wahr', '#wege', '#gabe'].map(id => container.querySelector(id))];
    expect(order.every(Boolean)).toBe(true);
    const sections = [...container.querySelectorAll('section')];
    const positions = order.map(s => sections.indexOf(s as HTMLElement));
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Arbeit braucht Raum.');
    expect(container.querySelector('#signature')).toBeNull();
  });

  it('has one main call to action in the hero and keeps the real entry paths', () => {
    const { container } = render(<SystemWorldHome locale="de" />);
    const hero = container.querySelector('#world-title')!.closest('section')!;
    expect(within(hero as unknown as HTMLElement).getByRole('link', { name: 'SAIMÔR OS ausprobieren' })).toHaveAttribute('href', '/demo');
    expect(within(hero as unknown as HTMLElement).getByRole('link', { name: 'So sieht das OS aus' })).toHaveAttribute('href', '#os');
    expect(within(hero as unknown as HTMLElement).getByText(/SAIMÔR OS bringt Post, Termine und Aufgaben/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Demo ausprobieren' })).toHaveAttribute('href', '/demo');
    expect(screen.getByRole('link', { name: 'Anmelden' }).getAttribute('href')).toContain('/login');
    for (const entry of screen.getAllByRole('link', { name: /Security Check/i })) {
      expect(entry).toHaveAttribute('href', '/de/einstieg/security-check');
    }
    expect(screen.getByRole('link', { name: 'Sicherheit & Transparenz' })).toHaveAttribute('href', '/de/trust');
    expect(screen.getByRole('link', { name: 'Gespräch anfragen' })).toHaveAttribute('href', '/de/kontakt');
  });

  it('shows the real OS interface and labels it honestly, without captions about image origin', () => {
    const { container } = render(<SystemWorldHome locale="de" />);
    const os = container.querySelector('#os')!;
    const shots = [...os.querySelectorAll('img')].map(i => i.getAttribute('src'));
    expect(shots).toEqual(['/brand/views/os-cafe.webp', '/brand/views/os-post.webp', '/brand/views/os-werkstatt.webp']);
    expect(os).toHaveTextContent('Echte Oberfläche · Demo-Café „Morgenrot“ mit Beispieldaten');
    expect(container.textContent).not.toMatch(/Originalmotiv|keine Bildschirmaufnahme|Raumfotografie/);
  });

  it('links the three products: OS flagship, YORI and Studio', () => {
    for (const locale of ['de', 'en'] as const) {
      const { container } = render(<SystemWorldHome locale={locale} />);
      expect(screen.getByRole('link', { name: locale === 'de' ? 'Das YORI-Haus entdecken' : 'Explore the YORI house' })).toHaveAttribute('href', locale === 'de' ? '/yori' : '/en/yori');
      expect(container.querySelector('#studio')).toHaveAttribute('href', locale === 'de' ? '/studio' : '/en/studio');
      expect(container.querySelector('#studio')).not.toHaveTextContent('Marius Fahrländer');
      expect(screen.getByRole('link', { name: locale === 'de' ? /Mehr über MÔRA/ : /More about MÔRA/ })).toHaveAttribute('href', locale === 'de' ? '/mora' : '/en/mora');
      cleanup();
    }
  });

  it('keeps the old framing and removed sections off the page', () => {
    const { container } = render(<SystemWorldHome locale="de" />);
    for (const gone of ['#system', '#earth-horizon', '#products', '[data-testid="earth-horizon"]']) {
      expect(container.querySelector(gone)).toBeNull();
    }
    expect(screen.queryByText(/Zwei Arbeitswelten/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Eine gemeinsame Grundlage/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Schwelle betreten/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Saimôr Desk/i)).not.toBeInTheDocument();
  });

  it('lets visitors test “but true?” with a labelled example, not a live analysis', () => {
    render(<SystemWorldHome locale="de" />);
    const probe = screen.getByTestId('truth-probe');
    expect(probe).toHaveTextContent('Beispiel · keine Live-Analyse');
    expect(screen.getByRole('heading', { name: 'Überzeugend. Aber wahr?' })).toBeInTheDocument();
  });

  it('has one quiet jade MÔRA, not the old flying mascot', () => {
    const { container } = render(<SystemWorldHome locale="de" />);
    expect(container.querySelector('[data-pixel-mora]')).toBeNull();
    expect(screen.queryByTestId('mora-flyby')).toBeNull();
    expect(screen.getByRole('heading', { level: 1 }).closest('section')!.querySelectorAll('[data-jade-presence]')).toHaveLength(1);
    container.querySelectorAll('[data-jade-presence] picture').forEach(pic => expect(pic.querySelector('source')).toHaveAttribute('srcset', '/brand/worlds/mora-jade-light.webp'));
    cleanup(); render(<ContextExplorer locale="de" />);
    fireEvent.click(screen.getByRole('button', { name: 'Zugriff' }));
    expect(screen.getByTestId('context-explorer')).toHaveTextContent('Verbindung bedeutet nicht grenzenlosen Zugriff.');
  });

  it('keeps the same promise in English', () => {
    render(<SystemWorldHome locale="en" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Work needs room.');
    expect(screen.getByRole('link', { name: 'Start Security Check' })).toHaveAttribute('href', '/en/entry/security-check');
    expect(screen.getByRole('link', { name: 'Start a conversation' })).toHaveAttribute('href', '/en/contact');
  });

  it('keeps the previous standalone prototype interactions tested without presenting them as the real products on the homepage', () => {
    render(<><WorkdayPreview locale="de"/><YoriRoomPreview locale="de"/></>);
    expect(screen.getByTestId('workday-preview')).toBeInTheDocument();
    const workday = within(screen.getByTestId('workday-preview'));
    fireEvent.click(workday.getByRole('button', { name: '10:15 Arbeiten' }));
    fireEvent.click(workday.getByRole('button', { name: 'Vorbereitung abschließen' }));
    expect(workday.getByText('Aufgabe erledigt')).toBeInTheDocument();
    fireEvent.click(workday.getByRole('button', { name: 'Post' }));
    fireEvent.click(workday.getByRole('button', { name: 'Beispiel-Freigabe erteilen' }));
    fireEvent.click(workday.getByRole('button', { name: 'Bordbuch' }));
    expect(screen.getByTestId('workday-preview')).toHaveTextContent('Beispiel-Freigabe erteilt');
    fireEvent.click(within(screen.getByTestId('yori-room-preview')).getByRole('button', { name: 'Finanzen' }));
    expect(screen.getByTestId('yori-room-preview').querySelector('[data-room-art]')).toHaveAttribute('data-room-art', 'cash');
    fireEvent.click(screen.getByRole('button', { name: 'Kassenbuch ansehen' }));
    expect(screen.getByTestId('yori-room-preview')).toHaveTextContent('Eine Rechnung ist noch offen.');
  });

  it('opens with headline, prominent slogan and MÔRA; the sorting stage lives one section lower', () => {
    const { container } = render(<SystemWorldHome locale="de" />);
    const hero = screen.getByRole('heading', { level: 1 }).closest('section')!;
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Arbeit braucht Raum.');
    expect(hero).toHaveTextContent('Make work fun again.');
    expect(hero.querySelector('[data-hero-stage]')).toBeNull();
    expect(within(hero as HTMLElement).getByRole('button', { name: 'Bewegung pausieren' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Rundgang mit MÔRA' })).toBeInTheDocument();
    const stage = container.querySelector('#unterschied [data-hero-stage]')!;
    expect(stage).toHaveTextContent('Bestellung: 3 Torten, Sa');
    expect(stage).toHaveTextContent('Ein Vorgang');
    expect(stage.parentElement).toContainElement(screen.getByRole('button', { name: 'Animation pausieren' }));
    expect(container.querySelector('[data-sign-stroke]')).toBeNull();
  });
});
