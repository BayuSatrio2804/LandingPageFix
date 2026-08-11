const ROUTE_COLOR = "#7A716E" as const;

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
