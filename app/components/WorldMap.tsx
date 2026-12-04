import { geoGraticule, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countries110m from 'world-atlas/countries-110m.json';

// Self-hosted world map. The outlines come from Natural Earth (public domain,
// via the world-atlas package) and are turned into SVG paths at BUILD time:
// this is a Server Component in a static export, so no map library, tile
// service or API key is involved, and visitors' browsers make no third-party
// requests. Replaces the Leaflet + CARTO tiles map, which started requiring
// an API key.

export type MapNode = { name: string; region: string; coords: [number, number] }; // [lat, lon]

const WIDTH = 1000;
const HEIGHT = 500;

const topo = countries110m as unknown as Topology<{ countries: GeometryCollection; land: GeometryCollection }>;
const land = feature(topo, topo.objects.land);
const borders = mesh(topo, topo.objects.countries, (a, b) => a !== b);

// precision(2): coarser adaptive resampling of curves, invisible at this size.
const projection = geoNaturalEarth1().fitSize([WIDTH, HEIGHT], { type: 'Sphere' }).precision(2);
// Whole-pixel coordinates in a 1000-wide viewBox are visually identical and
// roughly halve the inline SVG (it appears twice in the page: HTML + RSC data).
const path = geoPath(projection).digits(0);

// Crop the empty polar bands: from 84°N down to 58°S (keeps South America's tip).
const top = projection([0, 84])![1];
const bottom = projection([0, -58])![1];
const viewBox = `0 ${top.toFixed(1)} ${WIDTH} ${(bottom - top).toFixed(1)}`;

const landPath = path(land) ?? '';
const borderPath = path(borders) ?? '';
const gridPath = path(geoGraticule().step([20, 20])()) ?? '';

export default function WorldMap({ nodes }: { nodes: MapNode[] }) {
    const points = nodes.map((n) => ({ ...n, xy: projection([n.coords[1], n.coords[0]])! }));
    // Every hub links to every other hub, drawn as great-circle arcs.
    const links: string[] = [];
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            const d = path({
                type: 'LineString',
                coordinates: [[nodes[i].coords[1], nodes[i].coords[0]], [nodes[j].coords[1], nodes[j].coords[0]]],
            });
            if (d) links.push(d);
        }
    }

    return (
        <svg
            viewBox={viewBox}
            className="nc-worldmap w-full h-full block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={`Map of NationCHAT servers: ${nodes.map((n) => `${n.name} (${n.region})`).join(', ')}`}
        >
            <defs>
                <radialGradient id="nc-node-fill" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#a7e3c4" />
                    <stop offset="55%" stopColor="#3fa078" />
                    <stop offset="100%" stopColor="#1c362b" />
                </radialGradient>
            </defs>

            <path d={gridPath} className="nc-map-grid" />
            <path d={landPath} className="nc-map-land" />
            <path d={borderPath} className="nc-map-border" />

            {links.map((d, i) => (
                <path key={i} d={d} className="nc-map-link" />
            ))}

            {points.map((p) => (
                <g key={p.name} transform={`translate(${p.xy[0].toFixed(1)} ${p.xy[1].toFixed(1)})`} className="nc-map-node">
                    <title>{`${p.name} · ${p.region} · IRC node`}</title>
                    <circle r="7" className="nc-map-pulse" />
                    <circle r="6" fill="url(#nc-node-fill)" className="nc-map-dot" />
                    <text x="11" y="4" className="nc-map-label">{p.name}</text>
                </g>
            ))}
        </svg>
    );
}
