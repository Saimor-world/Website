import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import {afterEach,describe,expect,it} from 'vitest';
import YoriHousePreview from './YoriHousePreview';
afterEach(cleanup);
const click=(name:string)=>fireEvent.click(screen.getByRole('button',{name,exact:true}));
describe('YORI public example',()=>{
 it('does not make the invoice available before approval, and resets cleanly',()=>{
  render(<YoriHousePreview locale="de"/>);
  click('Cash');click('Rechnungsentwurf öffnen');
  expect(screen.queryByText('Rechnungsentwurf bereit')).toBeNull();
  click('Schreibtisch');click('Briefing öffnen');click('In die Werkstatt');click('Storyboard öffnen');click('Erdaufgang');
  expect(screen.getByRole('img',{name:'Erdaufgang'})).toBeVisible();
  click('Storyboard freigeben');click('Entwurf im Cash-Raum ansehen');
  expect(screen.getByText('Rechnungsentwurf bereit')).toBeVisible();
  expect(screen.getByText(/nicht versendet/i)).toBeVisible();
  click('Beispiel zurücksetzen');
  expect(screen.getByRole('button',{name:'Schreibtisch'})).toHaveAttribute('aria-pressed','true');
  click('Cash');click('Rechnungsentwurf öffnen');
  expect(screen.queryByText('Rechnungsentwurf bereit')).toBeNull();
 });
 it.each([
  {locale:'de' as const,desk:'Schreibtisch',brief:'Briefing öffnen',workshop:'In die Werkstatt',board:'Storyboard öffnen',approve:'Storyboard freigeben',cash:'Entwurf im Cash-Raum ansehen',invoice:'Rechnungsentwurf bereit',headings:['Briefing','Storyboard','Abrechnung']},
  {locale:'en' as const,desk:'Desk',brief:'Open the brief',workshop:'Go to the workshop',board:'Open the storyboard',approve:'Approve the storyboard',cash:'View the draft in the cash room',invoice:'Invoice draft ready',headings:['Brief','Storyboard','Billing']},
 ])('keeps one job name through every room ($locale)',({locale,desk,brief,workshop,board,approve,cash,invoice,headings})=>{
  render(<YoriHousePreview locale={locale}/>);
  const expectOneJob=(heading:string)=>{
   expect(screen.getAllByText(/Nordlicht|Reel 04/)).toHaveLength(1);
   const project=screen.getByText('Nordlicht · Reel 04',{exact:true});
   expect(project).toBeVisible();
   expect(project.closest('#yori-work-note')).toBeNull();
   expect(screen.getByRole('heading',{name:heading,level:3})).toBeVisible();
  };
  expectOneJob(headings[0]);
  click(brief);expectOneJob(headings[0]);
  click(workshop);expectOneJob(headings[1]);
  click(board);expectOneJob(headings[1]);
  click(approve);expectOneJob(headings[1]);
  click(cash);expectOneJob(headings[2]);
  expect(screen.getByText(invoice,{exact:true})).toBeVisible();
  click(desk);expectOneJob(headings[0]);
 });
});
