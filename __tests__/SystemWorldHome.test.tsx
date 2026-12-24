import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SystemWorldHome from '@/components/SystemWorldHome';

vi.mock('next/image', () => ({
  default: ({ alt = '', fill: _fill, priority: _priority, ...props }: any) => <img alt={alt} {...props} />,
}));
afterEach(cleanup);

describe('The SAIMÔR public arrival', () => {
  it.each(['de','en'] as const)('shows a single hero image and a complete product path in %s', locale => {
    const de=locale==='de', prefix=de?'':'/en';
    const {container}=render(<SystemWorldHome locale={locale}/>);
    const hero=screen.getByRole('region',{name:/Make work\s*fun again/});
    expect(hero.querySelectorAll('img[data-world-art]')).toHaveLength(1);
    expect(hero.querySelector('img')).toHaveAttribute('src','/brand/evolution/orbit-horizon.webp');
    expect(hero.querySelector('img')).toHaveAttribute('alt','');
    expect(hero.querySelector('canvas')).not.toBeInTheDocument();
    expect(hero.querySelector('[data-hero-orb]')).toBeNull();
    expect(container.querySelector('#blick [data-river-light]')).toHaveAttribute('href',prefix+'/mora');
    expect(screen.getAllByRole('heading',{level:1})).toHaveLength(1);
    expect(screen.getByRole('link',{name:de?'Arbeitsraum entdecken':'Discover the workspace'})).toHaveAttribute('href','#system');
    expect(container.querySelector('#products')).toBeInTheDocument();
    for(const [name,href] of [
      [de?'Zum SAIMÔR OS':'Explore SAIMÔR OS','/'+locale+'/os'],
      [de?'MÔRA kennenlernen':'Meet MÔRA',prefix+'/mora'],
      [de?'YORI-Atelier entdecken':'Explore the YORI atelier',prefix+'/yori'],
      [de?'Beratung':'Consulting',prefix+'/studio#beratung'],
      ['Workshops',prefix+'/studio#workshops'],
      [de?'Umsetzung':'Implementation',prefix+'/studio#umsetzung'],
      [de?'Kontakt aufnehmen':'Get in touch',de?'/de/kontakt':'/en/contact'],
    ]) expect(screen.getByRole('link',{name})).toHaveAttribute('href',href);
    const closing=screen.getByRole('region',{name:de?'Arbeit kann sich anders anfühlen.':'Work can feel different.'});
    expect(closing.previousElementSibling).toHaveAttribute('id','studio');
    expect(closing.querySelector('img')).toHaveAttribute('src','/brand/evolution/ink-river.webp');
    expect(closing.querySelector('img')).toHaveAttribute('alt','');
    expect(container.querySelector('a[href*="deep-view"],a[href*="security-check"]')).toBeNull();
    expect(container).not.toHaveTextContent(/Universe OS/);
  });
});
