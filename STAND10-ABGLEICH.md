# Abgleich vom 20.12.2026

Basis ist astra/retro-71 (c9e2627). Das Deployment von saimor.world vom 16.12. (dpl_6ckhs33J9j8yyzBF7kXFf21ckabm) liefert im Vercel-Plugin nur eine unvollständige Dateiliste. Der Vergleich der sichtbaren Prüfsummen mit der Basis (Arbeitskopie und LF) ergab folgende Abweichungen. Die Liste ist keine vollständige Bestandsaufnahme.

Nur lib/domain-review-flow.ts und vercel.json ließen sich vollständig abrufen und gegen die UID prüfen. Die Build-Anweisung entspricht dem Deployment. Die Git-Regel sperrt zusätzlich automatische Previews für diesen Arbeitsbranch. Die restlichen 24 Inhalte wurden gekürzt geliefert und deshalb nicht übernommen. Insbesondere fehlen die Änderungen am Quellenvergleich. Keine Rekonstruktion aus ausgeliefertem JavaScript.

| Pfad | SHA-1 des Deployments |
| --- | --- |
| components/DomainReview.tsx | f5a4286175ea58a99c52c36d3380e76b9a56a5d8 |
| components/EntryArticle.tsx | b555a5af96f3bff035ed798f7759e91f98e9b1ef |
| components/EntryHub.tsx | 48023a3d3b7d49fd2464ffc46044af57f44f1433 |
| components/FieldNotes.module.css | d42603ddffa1421a9cf2ed3d71f154f8fcac2d6b |
| components/Footer.tsx | 5ec876a744068164e6cdd5a77df1cd4e0efafabc |
| components/HomeAtelier.tsx | 9e9594719fe7c8f32fc744fe216b41f6a64161fb |
| components/HomeEditorial.module.css | 3a1aaf58fa213c788915c14e9805028c67f4ed70 |
| components/MoraMission.module.css | 19496dc849f9f4aa2e2e18ced717716c9472167a |
| components/MoraMission.tsx | de0725eb19ec10a3b3069c64db20e8f70b9c76b3 |
| components/MoraProductPage.test.tsx | ae12915a7781d52f554a1a19a6c369bfd7f025d5 |
| components/MoraProductPage.tsx | bd6746a9467bb86f8297b3f298cafd4ec89a88a4 |
| components/MoraSecondLook.module.css | eceb3633f6fddf0ba7d4e0d46af20ffe2b8b0863 |
| components/Navbar.tsx | 3cd2fda1bc52aa6eb1b1c317406acd6768015b01 |
| components/OsWorkspacePage.module.css | 35bec0fb223c685c3c3e25a663e4359c5fa99bb0 |
| components/OsWorkspacePage.tsx | e06346630b5ccfe994305a0887e3e9580e07bb7e |
| components/ScanPage.tsx | dc7fe7d633ba9b92ab26bb9c00c047ac164c595d |
| components/SecurityDemoRoom.tsx | e6505a2c62b3cb78889cfe744f2b6ec5df65d61b |
| components/SecurityGuide.tsx | 60392bf598f7d95051c48cb71482b57352b79f29 |
| components/SystemWorldHome.tsx | cd92646957e53eef07404556062829f472ace846 |
| components/YoriEditorialHouse.module.css | 6c014a99bf68150a22c7f8643669bf56648b8d2c |
| components/YoriHousePreview.tsx | fa4e4b1daff94267f3bb7e1e4ac238332e2c468f |
| components/YoriLanding.tsx | 886deb38489303f2ca9746297fd43d68035d86fb |
| lib/domain-review-flow.ts | 63eb6e26643cde618a4085acfd50259e9a96faaf |
| lib/entry-content.ts | e000c9e16e62f2fe9dcd837bda9b5b5a634de9a2 |
| lib/security-sample.ts | 89e8ac3b5e9103ce02c9cb71940721e64aed7672 |
| vercel.json | 7ef75ccc40bdefd1eb331ec033490c05b1f2643e |
