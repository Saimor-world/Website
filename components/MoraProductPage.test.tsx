import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import MoraProductPage from './MoraProductPage';

vi.mock('./AmbientParticleField', () => ({ default: () => <canvas aria-hidden="true" /> }));
vi.mock('@/components/DemoLaunchButton', () => ({ DemoLaunchButton: ({ label }: { label: string }) => <button>{label}</button> }));
afterEach(cleanup);

describe('MÔRA product page below the hero', () => {
  it('uses jade light in the context example, never the pixel mascot', () => {
    const { container } = render(<MoraProductPage locale="de" />);
    expect(container.querySelector('[data-mora-character]')).toBeNull();
    expect(container.querySelector('[data-jade-presence]')).not.toBeNull();
    expect(container.querySelector('[data-pixel-mora]')).toBeNull();
    expect(screen.queryByTestId('mora-companion')).toBeNull();
    expect(container.querySelector('#persona')).toBeNull();
    expect(container.querySelector('[data-mora-presence]')).toBeNull();
    expect([...container.querySelectorAll('[data-glass]')].map(c => c.getAttribute('data-glass'))).toEqual(['forest', 'water', 'light']);
  });

  it('keeps a connected, labelled example', () => {
    render(<MoraProductPage locale="de" />);
    fireEvent.click(screen.getByRole('button', { name: 'Termine' }));
    expect(screen.getByTestId('mora-context-preview')).toHaveTextContent('Mit Kontext in den Termin.');
    expect(screen.getByTestId('mora-context-preview')).toHaveTextContent('KEINE LIVE-DATEN');
    expect(screen.getByRole('button', { name: 'Termine' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Offene Dinge' }));
    expect(screen.getByTestId('mora-context-preview')).toHaveTextContent('Die Freigabe fehlt noch.');
    fireEvent.click(screen.getByRole('button', { name: 'Bewegung pausieren' }));
    expect(screen.getByTestId('mora-product')).toHaveAttribute('data-paused', 'true');
  });

  it('keeps the Deep View as a small door at the source, inside the scene', () => {
    const { container } = render(<MoraProductPage locale="de" />);
    expect(screen.queryByRole('heading', { name: 'Verstehe, was dich bei der Arbeit verbindet.' })).toBeNull();
    const door = screen.getByRole('link', { name: /Woher weiß MÔRA das\?/ });
    expect(door).toHaveAttribute('href', '/mora/deep-view?from=mora');
    expect(screen.getByTestId('mora-context-preview')).toContainElement(door);
    expect(container.querySelector('#deep-view')).toContainElement(door);
  });

  it('links the Deep View door in English', () => {
    render(<MoraProductPage locale="en" />);
    expect(screen.getByRole('link', { name: /How does MÔRA know\?/ })).toHaveAttribute('href', '/en/mora/deep-view?from=mora');
  });
});
