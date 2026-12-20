import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import MoraProductPage from './MoraProductPage';

afterEach(cleanup);
describe('MÔRA source review', () => {
  it.each([
    ['de', 'Beide Quellen ansehen', 'Haupteingang', 'Hofeingang', 'Teamnotiz', 'Du entscheidest, wen du informierst.'],
    ['en', 'View both sources', 'main entrance', 'courtyard entrance', 'Team note', 'You decide who to tell.'],
  ] as const)('compares two sources without rewriting the invitation (%s)', (locale, prompt, old, next, source, status) => {
    render(<MoraProductPage locale={locale} />);
    const scene = screen.getByTestId('mora-product');
    const details = scene.querySelector<HTMLDetailsElement>('details[data-source-comparison]')!;
    const summary = details.querySelector('summary')!;
    expect(summary).toHaveTextContent(prompt);
    expect(summary.querySelector('del,ins,textarea')).toBeNull();
    expect(summary).toHaveTextContent(old);
    expect(summary).toHaveTextContent(next);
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
