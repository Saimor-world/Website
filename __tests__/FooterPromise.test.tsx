import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import FooterPromise from '@/components/FooterPromise';
import FounderName from '@/components/FounderName';

afterEach(cleanup);

describe('Footer light cut and founder name', () => {
  it('lands the promise as a wordmark in the footer, with no monogram and no founder name', () => {
    for (const locale of ['de', 'en'] as const) {
      const { container } = render(<FooterPromise locale={locale} />);
      expect(screen.getByRole('heading', { name: 'Make work fun again.' })).toBeInTheDocument();
      expect(container.querySelector('[data-wordmark]')).toHaveTextContent('MWFA');
      expect(container.querySelectorAll('[data-promise-stroke]')).toHaveLength(0);
      expect(container).not.toHaveTextContent('Fahrländer');
      expect(screen.getByRole('button', { name: locale === 'de' ? 'Noch einmal ansehen' : 'Watch again' })).toBeInTheDocument();
      cleanup();
    }
  });

  it('sets the founder name as clean type, not as a faked signature', () => {
    const { container } = render(<FounderName locale="de" />);
    expect(container).toHaveTextContent('Marius');
    expect(container).toHaveTextContent('Fahrländer');
    expect(container.querySelector('svg')).toBeNull();
  });
});
