import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import MyzelSpores from '@/components/MyzelSpores';

afterEach(cleanup);

describe('Lichtung: loose work travels to MÔRA when tapped', () => {
  it('tells honestly what each light becomes and opens the way into the OS when all are gathered', () => {
    const { container } = render(<div><MyzelSpores locale="de" /></div>);
    expect(screen.getByRole('status')).toHaveTextContent('Tipp ein Licht an.');
    fireEvent.click(screen.getByRole('button', { name: 'Post: Anfrage von Lena K.' }));
    expect(screen.getByRole('status')).toHaveTextContent('Hochzeit, 40 Gäste');
    expect(container.firstElementChild).toHaveAttribute('data-fed', '1');
    fireEvent.click(screen.getByRole('button', { name: 'Termin: Probeessen Sa 10:00' }));
    fireEvent.click(screen.getByRole('button', { name: 'Rechnung: Anzahlung offen' }));
    expect(screen.getByRole('status')).toHaveTextContent('Ein Vorgang statt drei Baustellen.');
    expect(screen.getByRole('link', { name: 'So sieht das im OS aus' })).toHaveAttribute('href', '#os');
    fireEvent.click(screen.getByRole('button', { name: 'Noch einmal' }));
    expect(screen.getByRole('status')).toHaveTextContent('Tipp ein Licht an.');
  });
});
