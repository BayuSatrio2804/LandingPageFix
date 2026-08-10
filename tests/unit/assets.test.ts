import { existsSync } from "node:fs";
import { resolve } from "node:path";
import assets from "../../docs/research/assets.json";

it("maps every source asset to a unique local file", () => {
  expect(assets.length).toBeGreaterThan(0);
  expect(assets.every((asset) => asset.url && asset.kind && asset.localPath)).toBe(true);
  expect(new Set(assets.map((asset) => asset.localPath)).size).toBe(assets.length);
  expect(assets.every((asset) => existsSync(resolve(asset.localPath)))).toBe(true);
});
