import { describe, expect, it } from "vitest";

import {
  createFlightRoutes,
  createRoutePoints,
} from "@/lib/globe/flight-routes";

describe("flight route generation", () => {
  it("creates ten routes and two endpoint dots per route", () => {
    const routes = createFlightRoutes(10, () => 0.5);

    expect(routes).toHaveLength(10);
    expect(routes[0]).toEqual({
      startLat: 0,
      startLng: 0,
      endLat: 0,
      endLng: 0,
      color: ["#7A716E", "#7A716E"],
    });
    expect(createRoutePoints(routes)).toHaveLength(20);
  });

  it("maps random values to valid latitude and longitude ranges", () => {
    const values = [0, 0, 1, 1];
    const route = createFlightRoutes(1, () => values.shift() ?? 0.5)[0];

    expect(route).toMatchObject({
      startLat: -90,
      startLng: -180,
      endLat: 90,
      endLng: 180,
    });
  });

  it("returns endpoint values without sharing route objects", () => {
    const route = createFlightRoutes(1, () => 0.25)[0];
    const points = createRoutePoints([route]);

    expect(points).toEqual([
      { lat: -45, lng: -90 },
      { lat: -45, lng: -90 },
    ]);
    expect(points[0]).not.toBe(route);
  });
});
