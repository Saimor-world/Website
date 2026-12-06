# SAIMÔR Website · Beta-Vorschau

Ausgangspunkt ist die [Vercel-Vorschau vom 6. Dezember 2026](https://website-k6c2lgqkk-marius-projects-20aa51eb.vercel.app/de). Diese Fassung liegt als eigenständige statische Vorschau neben dem Next.js-Projekt. Die Brücke nutzt Beispieldaten, die Kontaktseite verweist auf E-Mail und Cal.com.

Vorschau lokal aus dem Repo-Stamm starten:

```sh
node design-studies/website-beta-final-2026-12-06/build.mjs /tmp/saimor-beta
python3 -m http.server 8080 --directory /tmp/saimor-beta
```

Die Startseite ist unter `/de/` erreichbar. Der Build übernimmt die vorhandenen WebP-Dateien und das OS-Hintergrundbild aus dem früheren Snapshot. Die selbst gehosteten Schriften liegen mit ihren OFL-Lizenzen in `site/fonts`.
