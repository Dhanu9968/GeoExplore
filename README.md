# Geological Survey & Exploration Data Platform

## Run locally (Windows PowerShell)

1. Extract this ZIP.
2. Open the inner `geo-survey-platform` folder in VS Code (the folder containing `package.json`).
3. In the VS Code terminal run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite.

## Included modules

- Overview dashboard with KPI cards, Karnataka map, Andhra Pradesh sample locations, elevation profile, mineral distribution and activity table.
- Survey Dashboard with searchable sample surveys and navigation to data entry.
- Exploration Records with searchable demonstration records.
- Geological Map with Karnataka boundary, sample points in both states, map layers and zoom controls.
- Survey Data Entry with required fields and session-level save.
- Location Observations with searchable sample field notes.
- Data Visualization with selectable monthly chart and mineral distribution.
- Survey Reports with downloadable text report summaries.
- Settings with editable profile and notification preferences (session-only).
- Help & Support with FAQs and a demo support request form.

## Notes

The records and analytics included are demonstration data. Survey entries and preference changes are held in browser memory for the current session; no backend or database is connected. The map uses online OpenStreetMap/Esri/OpenTopoMap tiles and a public Karnataka boundary GeoJSON source, so map layers require an internet connection. Andhra Pradesh sample locations are shown as survey markers; a verified AP district-boundary dataset has not been connected.
