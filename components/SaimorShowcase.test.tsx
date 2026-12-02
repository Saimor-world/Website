import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import SaimorShowcase from './SaimorShowcase';

describe('SaimorShowcase', () => {
  it('offers actual product entry paths without imitating either interface', () => {
    render(<SaimorShowcase locale="de" />);
    expect(screen.getByRole('heading', { name: /Zwei Arbeitswelten. Ein gemeinsames Fundament./i })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'SAIMÔR OS' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'OS öffnen · Anmeldung' })).toHaveAttribute('href', 'https://hq.saimor.world/os');
    expect(screen.getByRole('link', { name: /MÔRA im Detail entdecken/ }).getAttribute('href')).toBe('/mora');
    expect(screen.getByRole('link', { name: /Das YORI-Haus entdecken/ }).getAttribute('href')).toBe('/yori');
    expect(screen.getByRole('link', { name: /Studio entdecken/ }).getAttribute('href')).toBe('/studio');
    expect(screen.getByText('Ein japanisches Haus für kreative Arbeit.')).toBeTruthy();
    expect(screen.getByRole('img', {name: /Landschaft aus dem SAIMÔR OS Universum/})).toHaveAttribute('src','/brand/worlds/os-universe.webp');
    expect(screen.getByRole('img', {name: /Japanischer Teeraum/})).toHaveAttribute('src','/brand/worlds/yori-kyoto.jpg');
    expect(screen.queryByTestId('workday-preview')).toBeNull();
    expect(screen.queryByTestId('yori-room-preview')).toBeNull();
  });

  it('preserves English product routes', () => {
    render(<SaimorShowcase locale="en" />);
    expect(screen.getByRole('link', { name: 'Open OS · sign in' })).toHaveAttribute('href', 'https://hq.saimor.world/os');
    expect(screen.getByRole('link', { name: /Explore MÔRA/ }).getAttribute('href')).toBe('/en/mora');
    expect(screen.getByRole('link', { name: /Explore the YORI house/ }).getAttribute('href')).toBe('/en/yori');
    expect(screen.getByRole('link', { name: /Explore Studio/ }).getAttribute('href')).toBe('/en/studio');
  });
});
