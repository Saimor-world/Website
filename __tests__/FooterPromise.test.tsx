import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import FooterPromise from '@/components/FooterPromise';
import FounderSignature from '@/components/FounderSignature';
import { DRAWN_NAME_IS_REAL, DRAWN_NAME_STROKES } from '@/components/signature-drawn';

afterEach(cleanup);

describe('Footer transformation and founder signature', () => {
  it('turns the promise into the real MF monogram in the footer, without the founder name', () => {
    for (const locale of ['de', 'en'] as const) {
      const { container } = render(<FooterPromise locale={locale} />);
      expect(screen.getByRole('heading', { name: 'Make work fun again.' })).toBeInTheDocument();
      expect(container.querySelectorAll('[data-promise-stroke]')).toHaveLength(3);
      expect(container).not.toHaveTextContent('Fahrländer');
      expect(screen.getByRole('button', { name: locale === 'de' ? 'Verwandlung noch einmal' : 'Watch it again' })).toBeInTheDocument();
      cleanup();
    }
  });

  it('shows the drawn name only as a drawn name, never as the real signature', () => {
    expect(DRAWN_NAME_IS_REAL).toBe(false);
    const { container } = render(<FounderSignature locale="de" />);
    expect(screen.getByRole('img', { name: 'Gezeichneter Namenszug: Fahrländer' })).toBeInTheDocument();
    expect(container.querySelectorAll('[data-name-stroke]')).toHaveLength(DRAWN_NAME_STROKES.length);
    expect(container).toHaveTextContent('Marius Fahrländer');
  });
});
