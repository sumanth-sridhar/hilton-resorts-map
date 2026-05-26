# Hilton Resorts Map

An interactive web app showing Hilton resorts (Waldorf Astoria, Conrad, LXR,
Curio Collection, etc.) on a world map. UI inspired by
[nextcard.com/tools/hotelmaxxer](https://www.nextcard.com/tools/hotelmaxxer).

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS
- Leaflet + leaflet.markercluster (no API key required — uses CARTO Voyager
  OSM tiles)
- lucide-react icons

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint
```

## Structure

```
src/
  App.tsx                # page layout (header, title, filter bar, sidebar+map)
  main.tsx               # entry
  index.css              # tailwind + leaflet/marker styling
  components/
    Header.tsx           # top promo banner + nav pill + login
    Sidebar.tsx          # hotels count, All/On Map tabs, scrollable card grid
    HotelCard.tsx        # card: image, program badges, title, address, price
    HotelMap.tsx         # leaflet map, custom price markers, clustering
    HotelPopup.tsx       # popup card markup rendered into leaflet popups
  data/
    resorts.ts           # mock list of Hilton resorts with lat/lng + price
```

## Marker styles

Three div-icon styles match the reference design:

- **Price pill** — amber rounded pill with hotel icon + price (`$XXX`)
- **Cluster** — white circle with count, sized small/md/lg/xl by count
- **Single hotel** (CSS available, not currently used) — white pill with
  hotel icon

## Notes

- The filter bar, share/report footer, and program-data table at the bottom
  of the reference site are visually present but non-functional. Wiring up
  real filters is out of scope of this initial UI replication.
- All prices, ratings, and addresses are mock data for demo purposes.
