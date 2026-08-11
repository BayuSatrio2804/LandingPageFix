import type { Page } from "@playwright/test";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

export interface CapturedFrame {
  image: Buffer;
  timestamp: number;
  scrollY: number;
}

export interface PixelBounds {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface FrameDiff {
  changedPixels: number;
  ratio: number;
  bounds: PixelBounds | null;
  intersectsWebGL: boolean;
  diffImage: Buffer;
}

export async function installDeterminism(page: Page): Promise<void> {
  await page.addInitScript({
    content: `
      let parityState = 650 >>> 0;
      Math.random = () => ((parityState = (1664525 * parityState + 1013904223) >>> 0) / 4294967296);
      window.__JESKO_PARITY_SEED__ = 650;
    `,
  });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
}

export function compareFrame(
  targetBuffer: Buffer,
  cloneBuffer: Buffer,
  webGLBounds?: PixelBounds | null,
): FrameDiff {
  const target = PNG.sync.read(targetBuffer);
  const clone = PNG.sync.read(cloneBuffer);
  if (target.width !== clone.width || target.height !== clone.height) {
    throw new Error(`Frame dimensions differ: ${target.width}x${target.height} vs ${clone.width}x${clone.height}`);
  }

  const perceptual = new PNG({ width: target.width, height: target.height });
  pixelmatch(target.data, clone.data, perceptual.data, target.width, target.height, {
    threshold: .05,
    includeAA: true,
    diffMask: true,
    alpha: 1,
  });

  const output = new PNG({ width: target.width, height: target.height });
  let changedPixels = 0;
  let intersectsWebGL = false;
  let left = target.width;
  let top = target.height;
  let right = -1;
  let bottom = -1;

  for (let y = 0; y < target.height; y += 1) {
    for (let x = 0; x < target.width; x += 1) {
      const offset = (y * target.width + x) * 4;
      const inWebGL = Boolean(
        webGLBounds &&
        x >= webGLBounds.left && x <= webGLBounds.right &&
        y >= webGLBounds.top && y <= webGLBounds.bottom,
      );
      const exact =
        target.data[offset] !== clone.data[offset] ||
        target.data[offset + 1] !== clone.data[offset + 1] ||
        target.data[offset + 2] !== clone.data[offset + 2] ||
        target.data[offset + 3] !== clone.data[offset + 3];
      const changed = inWebGL ? perceptual.data[offset + 3] > 0 : exact;
      if (!changed) continue;

      changedPixels += 1;
      intersectsWebGL ||= inWebGL;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
      output.data[offset] = 255;
      output.data[offset + 1] = 0;
      output.data[offset + 2] = 190;
      output.data[offset + 3] = 255;
    }
  }

  return {
    changedPixels,
    ratio: changedPixels / (target.width * target.height),
    bounds: changedPixels ? { left, top, right, bottom } : null,
    intersectsWebGL,
    diffImage: PNG.sync.write(output),
  };
}

async function recordScreencast(
  page: Page,
  action: () => Promise<void>,
): Promise<CapturedFrame[]> {
  const session = await page.context().newCDPSession(page);
  const frames: CapturedFrame[] = [];
  const onFrame = (event: {
    data: string;
    sessionId: number;
    metadata: { timestamp?: number; scrollOffsetY?: number };
  }) => {
    frames.push({
      image: Buffer.from(event.data, "base64"),
      timestamp: event.metadata.timestamp ?? performance.now() / 1000,
      scrollY: event.metadata.scrollOffsetY ?? 0,
    });
    void session.send("Page.screencastFrameAck", { sessionId: event.sessionId }).catch(() => {
      // The last acknowledgement can race Page.stopScreencast during teardown.
    });
  };
  session.on("Page.screencastFrame", onFrame);
  const viewport = page.viewportSize() ?? { width: 1440, height: 900 };
  const fullResolution = process.env.PARITY_FULL_RES === "1";
  await session.send("Page.startScreencast", {
    format: "png",
    quality: 100,
    maxWidth: fullResolution ? viewport.width : Math.min(viewport.width, 360),
    maxHeight: fullResolution ? viewport.height : Math.min(viewport.height, 225),
    everyNthFrame: 1,
  });
  try {
    await action();
  } finally {
    await session.send("Page.stopScreencast");
    session.off("Page.screencastFrame", onFrame);
    await session.detach();
  }
  return frames;
}

export async function captureOpening(
  page: Page,
  url: string,
  repeatVisit = false,
): Promise<CapturedFrame[]> {
  if (repeatVisit) {
    await page.addInitScript(() => sessionStorage.setItem("hasVisited", "true"));
  } else {
    await page.addInitScript(() => sessionStorage.clear());
  }
  return recordScreencast(page, async () => {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(repeatVisit ? 5000 : 8000);
  });
}

export async function captureScroll(page: Page, duration = 2000): Promise<CapturedFrame[]> {
  await page.waitForTimeout(10_000);
  await page.evaluate(() => window.scrollTo(0, 0));

  return recordScreencast(page, async () => {
    await page.evaluate(async (scrollDuration) => {
      const maximum = document.documentElement.scrollHeight - innerHeight;
      const started = performance.now();
      await new Promise<void>((resolve) => {
        const step = (now: number) => {
          const progress = Math.min(1, (now - started) / scrollDuration);
          const eased = progress < .5 ? 2 * progress * progress : 1 - ((-2 * progress + 2) ** 2) / 2;
          const destination = maximum * eased;
          const smoothScroller = (window as typeof window & {
            lenis?: { scrollTo(value: number, options: { immediate: boolean; force: boolean }): void };
          }).lenis;
          if (smoothScroller) smoothScroller.scrollTo(destination, { immediate: true, force: true });
          else window.scrollTo({ top: destination, behavior: "instant" });
          if (progress < 1) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      });
    }, duration);
    await page.waitForTimeout(2000);
  });
}

export function alignFrames(target: CapturedFrame[], clone: CapturedFrame[]) {
  const count = Math.min(target.length, clone.length);
  if (count === 0) return [];
  const maximumTarget = Math.max(...target.map((frame) => frame.scrollY));
  const maximumClone = Math.max(...clone.map((frame) => frame.scrollY));
  if (maximumTarget > 0 && maximumClone > 0) {
    const targetIsBase = target.length <= clone.length;
    const base = targetIsBase ? target : clone;
    const candidate = targetIsBase ? clone : target;
    const baseMaximum = targetIsBase ? maximumTarget : maximumClone;
    const candidateMaximum = targetIsBase ? maximumClone : maximumTarget;
    return base.map((frame, index) => {
      const progress = frame.scrollY / baseMaximum;
      const match = candidate.reduce((best, next) => {
        const bestDistance = Math.abs(best.scrollY / candidateMaximum - progress);
        const nextDistance = Math.abs(next.scrollY / candidateMaximum - progress);
        return nextDistance < bestDistance ? next : best;
      });
      return targetIsBase
        ? { index, target: frame, clone: match }
        : { index, target: match, clone: frame };
    });
  }
  const targetDuration = target.at(-1)!.timestamp - target[0].timestamp;
  const cloneDuration = clone.at(-1)!.timestamp - clone[0].timestamp;
  const targetIsBase = target.length <= clone.length;
  const base = targetIsBase ? target : clone;
  const candidate = targetIsBase ? clone : target;
  const baseStart = base[0].timestamp;
  const candidateStart = candidate[0].timestamp;
  const baseDuration = targetIsBase ? targetDuration : cloneDuration;
  const candidateDuration = targetIsBase ? cloneDuration : targetDuration;
  return base.map((frame, index) => {
    const progress = baseDuration > 0 ? (frame.timestamp - baseStart) / baseDuration : 0;
    const match = candidate.reduce((best, next) => {
      const bestProgress = candidateDuration > 0 ? (best.timestamp - candidateStart) / candidateDuration : 0;
      const nextProgress = candidateDuration > 0 ? (next.timestamp - candidateStart) / candidateDuration : 0;
      return Math.abs(nextProgress - progress) < Math.abs(bestProgress - progress) ? next : best;
    });
    return targetIsBase
      ? { index, target: frame, clone: match }
      : { index, target: match, clone: frame };
  });
}
