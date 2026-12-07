// Swapped to the static SVG map (app/components/journey-map-static.tsx) on
// 2026-12-07 — CARTO's free basemap tiles started requiring an API key,
// which broke the Leaflet-based map (app/components/journey-map.tsx, kept
// around in case tiles get sorted out again and it's worth reviving). The
// static version needs no window/SSR workaround, so this file is now a
// plain re-export rather than a next/dynamic(..., { ssr: false }) loader.
export { JourneyMap } from './journey-map-static';
