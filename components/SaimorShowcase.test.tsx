import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import SaimorShowcase from './SaimorShowcase';

describe('SaimorShowcase', () => {
  it('offers three working journeys and describes the illustrative ink drawing', () => {
    render(<SaimorShowcase locale="de" />);
    expect(screen.getByRole('heading', { name: /Produkte/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /MÔRA im Detail entdecken/ }).getAttribute('href')).toBe('/mora');
    expect(screen.getByRole('link', { name: /Das YORI-Haus entdecken/ }).getAttribute('href')).toBe('/yori');
    expect(screen.getByRole('link', { name: /Studio entdecken/ }).getAttribute('href')).toBe('/studio');
    expect(screen.getByRole('img', { name: /Tuschezeichnung/ })).toBeTruthy();
  });

  it('preserves English product routes', () => {
    render(<SaimorShowcase locale="en" />);
    expect(screen.getByRole('link', { name: /Explore MÔRA/ }).getAttribute('href')).toBe('/en/mora');
    expect(screen.getByRole('link', { name: /Explore the YORI house/ }).getAttribute('href')).toBe('/en/yori');
    expect(screen.getByRole('link', { name: /Explore Studio/ }).getAttribute('href')).toBe('/en/studio');
  });
});
