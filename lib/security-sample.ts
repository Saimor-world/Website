export const findingIds = ['connection','browser-protection','limits'] as const;
export type FindingId = typeof findingIds[number];
export const sampleDomain='atelier.example';

export function findingFromParam(value?: string | null): FindingId | null {
 return (findingIds as readonly string[]).includes(value??'')?value as FindingId:null;
}
export const sampleFindingCopy = {
 de:[
 ['Beobachtet','HTTPS ist erreichbar.','Eine verschlüsselte Verbindung schützt den Transport. Sie sagt nicht, ob die Anwendung selbst sicher ist.','Beleg im Beispiel: Die öffentliche Seite ist über HTTPS erreichbar.','HTTPS-Beobachtung dokumentieren','HTTPS war im Beispiel erreichbar. Wenn sich das Hosting ändert, bitte erneut prüfen.'],
 ['Nachsehen','Eine Browser-Schutzregel ist nicht sichtbar.','Das ist eine Rückfrage an die Person, die deine Website betreut. Es ist kein Nachweis eines Einbruchs.','Beleg im Beispiel: In der öffentlichen Antwort ist die betreffende Regel nicht erkennbar.','Website-Betreuung um Einordnung bitten','Bitte kläre, ob die im Beispiel nicht sichtbare Browser-Schutzregel vorgesehen ist und wer sie betreut. Ergebnis als Notiz zum Befund festhalten.'],
 ['Nicht geprüft','Konten, Server und interne Daten.','Eine Außenansicht ersetzt kein Audit. Über interne Zugriffe und gespeicherte Daten macht dieses Beispiel keine Aussage.','Der Beispiel-Check fragt keine Domain ab und überträgt keine Daten.','Prüfumfang mit der zuständigen Person klären','Bitte festhalten, wer für Konten, Server und Backups verantwortlich ist und wann diese separat geprüft werden sollen.'],
 ],
 en:[
 ['Observed','HTTPS is available.','Encryption protects data in transit. It does not show whether the application itself is secure.','Sample evidence: the public page can be reached over HTTPS.','Record the HTTPS observation','HTTPS was available in the sample. Recheck if the hosting setup changes.'],
 ['Review','One browser protection rule is not visible.','Ask the person who maintains your website. This is not evidence of a breach.','Sample evidence: the relevant rule is not visible in the public response.','Ask the site maintainer to review','Please check whether the rule not shown in the sample is expected and who maintains it. Add the answer as a note on this finding.'],
 ['Not checked','Accounts, servers and internal data.','An external view is not an audit. It cannot say who can access internal systems or stored data.','This sample check does not query a domain or transmit data.','Discuss what needs a separate review','Please record who owns accounts, servers and backups, and when they will be reviewed separately.'],
 ],
} as const;
