import { render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { JetGlobe } from "@/components/globe/JetGlobe";

const mocks = vi.hoisted(() => {
  const controls = {
    autoRotate: false,
    autoRotateSpeed: 0,
    enableZoom: true,
    enablePan: true,
    enableDamping: false,
    getPolarAngle: vi.fn(() => Math.PI / 2),
    minPolarAngle: 0,
    maxPolarAngle: Math.PI,
    dispose: vi.fn(),
  };
  const material = { shininess: 10, specular: null, needsUpdate: false };
  const renderer = { dispose: vi.fn(), forceContextLoss: vi.fn() };
  const globe = {
    backgroundColor: vi.fn(), globeImageUrl: vi.fn(), showAtmosphere: vi.fn(),
    arcsData: vi.fn(), arcColor: vi.fn(), arcStroke: vi.fn(), arcDashLength: vi.fn(),
    arcDashGap: vi.fn(), arcDashAnimateTime: vi.fn(), arcsTransitionDuration: vi.fn(),
    pointsData: vi.fn(), pointColor: vi.fn(), pointAltitude: vi.fn(), pointRadius: vi.fn(),
    pointResolution: vi.fn(), pointsTransitionDuration: vi.fn(), width: vi.fn(), height: vi.fn(),
    pointOfView: vi.fn(),
    globeMaterial: vi.fn(() => material), controls: vi.fn(() => controls),
    renderer: vi.fn(() => renderer),
  };
  for (const method of Object.values(globe)) {
    if (typeof method === "function" && ![globe.globeMaterial, globe.controls, globe.renderer].includes(method)) {
      method.mockReturnValue(globe);
    }
  }
  return { controls, globe, material };
});

vi.mock("globe.gl", () => ({
  default: function MockGlobe() {
    return mocks.globe;
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
    matches: query === "(min-width: 992px)",
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
  Object.defineProperty(window, "WebGLRenderingContext", {
    configurable: true,
    value: class WebGLRenderingContext {},
  });
});

afterEach(() => {
  Reflect.deleteProperty(window, "WebGLRenderingContext");
});

it("configures the target route globe and locked controls", async () => {
  render(<JetGlobe />);

  await waitFor(() => expect(mocks.globe.showAtmosphere).toHaveBeenCalledWith(false));
  expect(mocks.globe.arcsData).toHaveBeenCalledWith(expect.arrayContaining([expect.any(Object)]));
  expect(mocks.globe.arcDashAnimateTime).toHaveBeenCalledWith(8000);
  expect(mocks.globe.pointsData).toHaveBeenCalledWith(expect.any(Array));
  expect(mocks.globe.pointOfView).toHaveBeenCalledWith({ altitude: 2 }, 0);
  expect(mocks.controls.autoRotate).toBe(true);
  expect(mocks.controls.autoRotateSpeed).toBe(2);
  expect(mocks.controls.enableZoom).toBe(false);
  expect(mocks.controls.enablePan).toBe(false);
});
