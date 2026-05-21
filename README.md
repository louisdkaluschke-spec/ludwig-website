# LUDWIG Apartments — Website

Statische Website für [stayludwig.com](https://stayludwig.com).

## Struktur

```
.
├── index.html          # Startseite
├── apartments.html     # Apartment-Übersicht
├── apartment.html      # Einzel-Apartment
├── blog.html           # Blog
├── ueber-uns.html      # Über uns
├── kontakt.html        # Kontakt
├── buchung.html        # Buchungsanfrage
├── members.html        # Mitgliederbereich
├── assets/
│   ├── style.css       # Styles (Brand-Tokens: ivory/charcoal/warm)
│   ├── script.js       # JavaScript
│   ├── data.js         # Apartment-Daten
│   └── *.png           # Logos
└── netlify.toml        # Hosting-Konfiguration
```

## Editing

Direkt im Browser via [github.dev](https://github.dev):
1. Auf github.com das Repo öffnen
2. Punkt-Taste `.` drücken
3. Im VS-Code-Browser-Editor Änderungen machen
4. Source Control → Commit → Push
5. Netlify deployed automatisch in ~30 Sek

## Deployment

Auto-Deploy via Netlify bei jedem Push auf `main`.
