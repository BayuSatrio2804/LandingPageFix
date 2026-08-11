import { PNG } from "pngjs";
import { expect, it, vi } from "vitest";

import { compareFrame, installDeterminism } from "../parity/parity-helpers";

function imageWithPixel(redAt = -1) {
  const png = new PNG({ width: 2, height: 2 });
  for (let index = 0; index < 4; index += 1) {
    const offset = index * 4;
    png.data[offset] = index === redAt ? 255 : 0;
    png.data[offset + 1] = 0;
    png.data[offset + 2] = 0;
    png.data[offset + 3] = 255;
  }
  return PNG.sync.write(png);
}

it("reports one exact changed pixel and its bounds", () => {
  const result = compareFrame(imageWithPixel(), imageWithPixel(2));

  expect(result.changedPixels).toBe(1);
  expect(result.ratio).toBe(.25);
  expect(result.bounds).toEqual({ left: 0, top: 1, right: 0, bottom: 1 });
  expect(PNG.sync.read(result.diffImage)).toMatchObject({ width: 2, height: 2 });
});

it("installs the same deterministic seed and media settings in both contexts", async () => {
  const target = { addInitScript: vi.fn(), emulateMedia: vi.fn() };
  const clone = { addInitScript: vi.fn(), emulateMedia: vi.fn() };

  await installDeterminism(target as never);
  await installDeterminism(clone as never);

  expect(target.addInitScript).toHaveBeenCalledOnce();
  expect(clone.addInitScript).toHaveBeenCalledWith(target.addInitScript.mock.calls[0][0]);
  expect(target.emulateMedia).toHaveBeenCalledWith({ colorScheme: "light", reducedMotion: "no-preference" });
});
