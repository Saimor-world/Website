import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import MoraLandingPage from './MoraLandingPage';

vi.mock('@/components/DemoLaunchButton', () => ({ DemoLaunchButton: ({ label }: { label: string }) => <button>{label}</button> }));
vi.mock('./DemoLaunchButton', () => ({ DemoLaunchButton: ({ label }: { label: string }) => <button>{label}</button> }));
beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => null);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe('MÔRA hero', () => {
  it('shows one calm jade presence with three glass planets', () => {
    const { container } = render(<MoraLandingPage locale="de" />);
    expect(screen.getByText('MÔRA begleitet dich im lebenden Zwilling deines Unternehmens. Sie verbindet, was du wissen musst, und bleibt still, wenn nichts ansteht.')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-mora-presence]')).toHaveLength(1);
    expect(screen.getByRole('img', { name: /MÔRA als ruhige Jade-Präsenz/ }).querySelector('[data-jade-presence]')).not.toBeNull();
    expect(container.querySelector('[data-pixel-mora]')).toBeNull();
    expect([...container.querySelectorAll('[data-glass]')].map(c => c.getAttribute('data-glass'))).toEqual(['forest', 'water', 'light']);
    for (const label of ['Dateien', 'Termine', 'Nachrichten']) expect(screen.getByText(label)).toBeInTheDocument();
    expect(container.querySelector('img[src*="mora-stone"]')).toBeNull();
  });

  it('speaks English', () => {
    render(<MoraLandingPage locale="en" />);
    expect(screen.getByText('MÔRA accompanies you in the living twin of your company. She connects what you need to know and stays quiet when nothing needs attention.')).toBeInTheDocument();
  });
});
