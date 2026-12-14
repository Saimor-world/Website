import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import AboutFounder from './AboutFounder';
import ContactEditorial from './ContactEditorial';

afterEach(cleanup);

describe('SAIMÔR editorial work pages', () => {
  it.each([
    {locale:'de' as const, about:'Wer SAIMÔR baut.', contactPath:'/de/kontakt', contact:'Kontakt aufnehmen', email:'E-Mail schreiben', studio:'Zum Studio', studioPath:'/studio#wege'},
    {locale:'en' as const, about:'Who builds SAIMÔR.', contactPath:'/en/contact', contact:'Get in touch', email:'Send an email', studio:'Explore the Studio', studioPath:'/en/studio#wege'},
  ])('links the founder, direct contact and existing Studio anchors ($locale)', ({locale,about,contactPath,contact,email,studio,studioPath}) => {
    const {unmount} = render(<AboutFounder locale={locale}/>);
    expect(screen.getByRole('heading',{level:1,name:about})).toBeVisible();
    expect(screen.getByText('Marius')).toBeVisible();
    expect(screen.getByText(/26, .*Stuttgart/)).toBeVisible();
    expect(screen.getByRole('link',{name:contact})).toHaveAttribute('href',contactPath);
    unmount();
    render(<ContactEditorial locale={locale}/>);
    expect(screen.getAllByRole('heading',{level:1})).toHaveLength(1);
    expect(screen.getByRole('link',{name:email})).toHaveAttribute('href',expect.stringMatching(/^mailto:contact@saimor\.world\?subject=/));
    expect(screen.queryByRole('link',{name:studio})).toBeNull(); // einziges Ende: das Formular, kein zweiter Schluss
  });
});
