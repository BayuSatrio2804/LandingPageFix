import { PORT_COORDINATES } from "@/lib/globe/port-coordinates";

const ROUTE_COLOR = "#EC6A2C" as const;

export interface GlobeRoute {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: [typeof ROUTE_COLOR, typeof ROUTE_COLOR];
}

export interface GlobePoint {
  lat: number;
  lng: number;
}

const latitude = (random: () => number) => 180 * (random() - 0.5);
const longitude = (random: () => number) => 360 * (random() - 0.5);

export function createFlightRoutes(
  count = 10,
  random: () => number = Math.random,
): GlobeRoute[] {
  return Array.from({ length: count }, () => ({
    startLat: latitude(random),
    startLng: longitude(random),
    endLat: latitude(random),
    endLng: longitude(random),
    color: [ROUTE_COLOR, ROUTE_COLOR],
  }));
}

export function createRoutePoints(routes: GlobeRoute[]): GlobePoint[] {
  return routes.flatMap((route) => [
    { lat: route.startLat, lng: route.startLng },
    { lat: route.endLat, lng: route.endLng },
  ]);
}

export function createRoutesFromPairs(pairs: { from: string; to: string }[]): GlobeRoute[] {
  return pairs.flatMap((pair) => {
    const start = PORT_COORDINATES[pair.from];
    const end = PORT_COORDINATES[pair.to];
    if (!start || !end) return [];

    return [
      {
        startLat: start.lat,
        startLng: start.lng,
        endLat: end.lat,
        endLng: end.lng,
        color: [ROUTE_COLOR, ROUTE_COLOR] as [typeof ROUTE_COLOR, typeof ROUTE_COLOR],
      },
    ];
  });
}
