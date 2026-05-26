# Hilton Resorts Map

An interactive map of Hilton hotel brands (Hilton Honors, Waldorf Astoria, Conrad, LXR, Curio Collection) inspired by the [NextCard HotelMaxxer](https://www.nextcard.com/tools/hotelmaxxer) UI.

## Features

- **Split-view layout** — scrollable hotel card sidebar + interactive map panel
- **Filter bar** — search by name/city, filter by program, adjust price range
- **Hotel cards** — 2-column grid with images, program badges, star ratings, addresses, and nightly prices
- **Map markers** — pill-shaped price markers (matching HotelMaxxer style) with placeholder map when no Google Maps API key is set
- **Detail modal** — click a hotel to see nightly pricing bar chart, date-based rate table, and quick links
- **Responsive** — sidebar-only on mobile, split view on wider screens

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Google Maps (optional)

To enable the real Google Maps view, create a `.env.local` file:

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

Without a key the app renders a styled placeholder map with interactive price markers.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Google Maps JavaScript API** (optional)
