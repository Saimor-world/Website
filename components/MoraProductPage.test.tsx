import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import MoraProductPage from './MoraProductPage';

afterEach(cleanup);
describe('MÔRA source review', () => {
  it.each([
    ['de', 'Quelle ansehen', 'Haupteingang', 'Hofeingang', 'Teamnotiz', 'Versand offen'],
    ['en', 'View source', 'main entrance', 'courtyard entrance', 'Team note', 'Awaiting send'],
  ] as const)('compares the draft with its sources without sending (%s)', (locale, prompt, old, next, source, status) => {
    render(<MoraProductPage locale={locale} />);
    const scene = screen.getByTestId('mora-product');
    const details = scene.querySelector('details')!;
    const summary = details.querySelector('summary')!;
    expect(summary).toHaveTextContent(prompt);
    expect(summary.querySelector('del')).toHaveTextContent(old);
    expect(summary.querySelector('ins')).toHaveTextContent(next);
    expect(details.open).toBe(false);
    summary.click();
    expect(details.open).toBe(true);
    expect(within(details).getByText(source)).toBeVisible();
    const evidence = details.querySelectorAll('blockquote');
    expect(evidence[0]).toHaveTextContent(next);
    expect(evidence[1]).toHaveTextContent(old);
    summary.click();
    expect(details.open).toBe(false);
    expect(within(scene).getByText(status)).toBeVisible();
    expect(scene.querySelector('form,iframe,video,audio')).toBeNull();
  });
});
