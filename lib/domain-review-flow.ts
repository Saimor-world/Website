export type ReviewFinding = { title: string; note: string };
export type DomainReport = { domain: string; checkedAt: string; partial: boolean; findings: ReviewFinding[] };
export const domainReportKey = 'saimor.domain-review.report.v1';
export const reportSelectionKey = 'saimor.domain-review.selection.v1';
const clean = (value: unknown, length: number) => typeof value === 'string' ? value.trim().slice(0, length) : '';
export function readDomainReport(value: unknown): DomainReport | null {
 if (!value || typeof value !== 'object') return null;
 const data = value as Record<string, unknown>;
 const domain = clean(data.domain, 255);
 const checkedAt = clean(data.checkedAt, 30);
 if (!domain || !checkedAt || !Number.isFinite(Date.parse(checkedAt)) || !Array.isArray(data.findings)) return null;
 const findings = data.findings.slice(0, 20).flatMap((f: unknown) => {
  if (!f || typeof f !== 'object') return [];
  const row = f as Record<string, unknown>;
  const title = clean(row.title, 180), note = clean(row.note, 600);
  return title && note ? [{title,note}] : [];
 });
 return {domain,checkedAt,partial:data.partial!==false,findings};
}
export function normalizeDomainInput(value: string) {
 const input = value.trim().replace(/^https?:\/\//i, '').replace(/\/$/, '');
 return input.length <= 253 && /^(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?\.)+[\p{L}][\p{L}\p{N}-]{1,62}$/u.test(input) ? input.toLowerCase() : null;
}
