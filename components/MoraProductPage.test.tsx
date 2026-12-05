import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MoraProductPage from './MoraProductPage';

describe('MÔRA second look', () => {
  it.each([['de','Zeig mir den Unterschied','Heute empfängt das Atelier seine Gäste im Hof.'],['en','Show me the difference','Today the studio is welcoming guests in the courtyard.']] as const)('shows a quiet, bilingual example (%s)', (locale, prompt, intro) => {
    const { container }=render(<MoraProductPage locale={locale}/>);
    const scene=screen.getByTestId('mora-product');
    expect(within(scene).getByText(intro)).toBeInTheDocument();
    expect(scene.querySelector('summary')).toHaveTextContent(prompt);
    expect(scene.querySelector('details')).not.toHaveAttribute('open');
    expect(scene.querySelectorAll('figure svg')).toHaveLength(1);
    expect(within(scene).getByText('MÔRA',{exact:true})).toBeInTheDocument();
    expect(scene).not.toHaveTextContent(/Nora/i);
    expect(container.querySelector('video, audio, iframe, form')).toBeNull();
  });
});
