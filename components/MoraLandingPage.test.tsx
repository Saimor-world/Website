import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MoraLandingPage from './MoraLandingPage';

vi.mock('./DemoLaunchButton', () => ({ DemoLaunchButton: ({ label }: { label: string }) => <button>{label}</button> }));
afterEach(cleanup);

describe('The editorial MÔRA page', () => {
  it('uses the river artwork rather than a pixel canvas and keeps the demo reachable', () => {
    const { container } = render(<MoraLandingPage locale="de"><p>Beispielinhalt</p></MoraLandingPage>);
    expect(screen.getByRole('heading', { name: 'Den Faden behalten.' })).toBeVisible();
    expect(container.querySelector('[data-mora-art] img')?.getAttribute('src')).toContain('river-valley');
    expect(container.querySelector('[data-mora-seam] img')).toBeNull();
    expect(container.querySelector('[data-mora-seam] svg')).not.toBeNull();
    expect(container.querySelector('canvas')).toBeNull();
    expect(screen.getByRole('link', { name:'MÔRA erleben' })).toHaveAttribute('href','#zusammenhang');
    expect(screen.queryByRole('button', { name:'Demo öffnen' })).toBeNull();
    expect(screen.getByRole('link', { name:'Gespräch vereinbaren' })).toHaveAttribute('href','/de/kontakt');
    expect(screen.getByText('Beispielinhalt')).toBeVisible();
  });
  it('provides English wording without changing the route anchor', () => {
    render(<MoraLandingPage locale="en" />);
    expect(screen.getByRole('heading', { name:'Keep the thread.' })).toBeVisible();
    expect(screen.getByRole('link', { name:'Experience MÔRA' })).toHaveAttribute('href','#zusammenhang');
  });
});
