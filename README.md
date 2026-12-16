# Backroad

Motorcycle companion, installed on an iPhone or Android phone from its web address. Static site, no build step.

- `index.html`: the whole app (styles, markup, script).
- `geo.json`: Czech districts (simplified from ČÚZK INSPIRE data, via siwekm/czech-geojson) and the list of famous places.
- `leaflet.js`, `leaflet.css`: Leaflet 1.9, BSD-2-Clause. Map pictures come from OpenStreetMap, road snapping from the public OSRM server.
- `sw.js`: offline copy. Pages load from the saved copy and refresh in the background, so a new version shows on the second open. Raise the cache name (`backroad-1`) when an icon, a font, Leaflet or `geo.json` changes. Never rename `backroad-tiles`.
- `manifest.webmanifest`, icons, fonts: what the Home Screen install needs. Fonts: Barlow (OFL). Icons: Lucide (ISC).

Data is stored only in the phone: `localStorage` key `backroad`, photos in IndexedDB `backroad-photos`. Keep both names and the data shape (add fields, never rename them), and keep the web address, or saved data is lost.

Every push to `main` is deployed once the Vercel project is connected to this repository.
