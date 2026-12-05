import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import SystemWorldHome from '@/components/SystemWorldHome';
import { readFileSync } from 'node:fs';

vi.mock('next/image', () => ({
  default: ({ alt = '', fill: _fill, priority: _priority, ...props }: any) => <img alt={alt} {...props} />,
}));
afterEach(cleanup);

it('keeps the artwork static and treats motion as an optional short light transition', () => {
  render(<SystemWorldHome locale="de"/>);
  const hero=screen.getByRole('region',{name:/Make work\s*fun again/});
  expect(hero.querySelectorAll('[data-world-art]')).toHaveLength(1);
  expect(hero.querySelectorAll('video, canvas')).toHaveLength(0);
  const css=readFileSync('components/HomeEditorial.module.css','utf8');
  expect(css).toMatch(/prefers-reduced-motion:no-preference[^\n]+animation:rise 3\.2s ease-out both/);
  expect(css).not.toMatch(/animation:[^;{}]*infinite/);
});
