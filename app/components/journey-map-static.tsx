import Link from 'next/link';
import { places } from '../data/places';
import { WORLD_LAND_PATH } from '../data/world-land-path';

const VIEW_W = 900;
const VIEW_H = 420;

// Projected with d3-geo (geoEquirectangular, fitted to a 900x420 viewBox
// padded around these five places) — see app/data/world-land-path.ts for the
// matching land outline generated the same way. Order matches
// app/data/places.ts (chronological).
const truePositions: [number, number][] = [
  [431.2, 120.9], // Mindelo
  [431.3, 121.2], // Matosinhos
  [462.2, 100.3], // Lanaken
  [462.3, 100.4], // Maastricht
  [513.3, 121.9], // Sabancı University, Istanbul
];

// Mindelo/Matosinhos and Lanaken/Maastricht are only a few km apart in real
// life, which puts their true projected positions almost on top of each
// other at this scale. The dashed route above still traces the true
// coordinates; these are just where each numbered pin is drawn so all five
// stay legible and clickable.
const displayPositions: [number, number][] = [
  [431.2, 102.9], // Mindelo — nudged up
  [431.3, 139.2], // Matosinhos — nudged down
  [462.2, 82.3], // Lanaken — nudged up
  [462.3, 118.4], // Maastricht — nudged down
  [513.3, 121.9], // Istanbul — unchanged
];

const routeD = `M${truePositions.map(([x, y]) => `${x},${y}`).join(' L')}`;

export function JourneyMap() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-medium">Places I&apos;ve studied, lived, and worked</h2>
      <p className="mb-4 text-sm" style={{ color: 'var(--ink-muted)' }}>
        Five places that trace my life so far: childhood in Mindelo and Matosinhos, my first year
        of university in Lanaken, my degree in Maastricht, and an exchange semester in Istanbul.
        They&apos;re also the exact five cities behind my{' '}
        <Link href="/projects/city-walkability" className="underline">
          Geospatial Walkability Analytics project
        </Link>
        {' '}— studying their pedestrian networks was my way of taking a closer look at places
        that shaped me. I&apos;d love to keep adding more pins to this map as life adds more
        places.
      </p>
      <div className="journey-map-frame w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="block h-auto w-full"
          role="img"
          aria-label="A stylized world map marking the five places listed above"
        >
          <rect width={VIEW_W} height={VIEW_H} fill="var(--bg)" />
          <path d={WORLD_LAND_PATH} fill="var(--accent)" fillOpacity={0.14} stroke="var(--border-soft)" strokeWidth={1} />
          <path
            d={routeD}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={2}
            strokeDasharray="2 10"
            strokeLinecap="round"
            opacity={0.6}
          />
          {places.map((p, i) => {
            const [x, y] = displayPositions[i];
            return (
              <g key={p.city}>
                <circle cx={x} cy={y} r={13} fill="var(--accent)" stroke="var(--bg)" strokeWidth={3} />
                <text
                  x={x}
                  y={y + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={12}
                  fontWeight={600}
                  fill="#fefefe"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <ol className="mt-4 grid gap-2 sm:grid-cols-2">
        {places.map((p, i) => (
          <li key={p.city} className="flex items-baseline gap-2 text-sm">
            <span
              className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-xs font-semibold"
              style={{ background: 'var(--accent)', color: '#fefefe' }}
            >
              {i + 1}
            </span>
            <span style={{ color: 'var(--ink)' }}>
              {p.city}, {p.country}
              <span style={{ color: 'var(--ink-muted)' }}> — {p.label}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
