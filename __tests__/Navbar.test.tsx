import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Navbar from '@/components/Navbar';

const navigation = vi.hoisted(() => ({ path: '/de' }));

vi.mock('next/navigation', () => ({
  usePathname: () => navigation.path,
}));

vi.mock('next/image', () => ({
  default: (props: any) => <img {...props} />,
}));

vi.mock('next-auth/react', () => ({
  useSession: () => ({ data: null, status: 'unauthenticated' }),
}));

afterEach(() => {
  navigation.path = '/de';
  cleanup();
});

describe('Navbar logo treatment', () => {
  it('does not box the seal in a flat white tile', () => {
    render(<Navbar locale="de" />);

    const seal = screen.getByRole('link', { name: 'Saimôr Startseite' }).querySelector('img')!;
    const container = seal.parentElement;

    expect(container?.className ?? '').not.toMatch(/\bbg-white\b/);
  });

  it('uses the approved master without a navbar-specific blend mode', () => {
    render(<Navbar locale="de" />);

    const seal = screen.getByRole('link', { name: 'Saimôr Startseite' }).querySelector('img')!;

    expect(seal.getAttribute('src')).toBe('/brand/saimor-sigil-restored-v1.webp');
    expect(seal.className).not.toMatch(/mix-blend-screen/);
  });

  it('switches English Earth to /earth instead of the missing /de/earth route', () => {
    navigation.path = '/en/earth';
    render(<Navbar locale="en" />);

    expect(screen.getAllByRole('link', { name: 'Switch language to DE' })[0]).toHaveAttribute('href', '/earth');
  });
});

it('passes a real brand click to the discoveries listener', () => {
  navigation.path = '/de';
  const listener = vi.fn();
  window.addEventListener('saimor-logo-click', listener);
  try {
    render(<Navbar locale="de" />);
    const link = screen.getByRole('link', {name:'Saimôr Startseite'});
    link.addEventListener('click', event => event.preventDefault());
    link.click();
    expect(listener).toHaveBeenCalledTimes(1);
  } finally {
    window.removeEventListener('saimor-logo-click', listener);
  }
});
