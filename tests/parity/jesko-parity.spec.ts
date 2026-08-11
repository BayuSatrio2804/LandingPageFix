import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page, type TestInfo } from "@playwright/test";

import {
  alignFrames,
  captureOpening,
  captureScroll,
  compareFrame,
  installDeterminism,
  type CapturedFrame,
} from "./parity-helpers";

const targetUrl = "https://jeskojets.com/";
const cloneUrl = "http://127.0.0.1:3000/";

async function deterministicPair(page: Page) {
  const clone = page;
  const target = await page.context().newPage();
  await Promise.all([installDeterminism(target), installDeterminism(clone)]);
  return { target, clone };
}

function persistFrames(root: string, side: string, frames: CapturedFrame[]) {
  const directory = join(root, side);
  mkdirSync(directory, { recursive: true });
  frames.forEach((frame, index) => {
    writeFileSync(join(directory, `${String(index).padStart(5, "0")}.png`), frame.image);
  });
}

function compareAndPersist(
  testInfo: TestInfo,
  name: string,
  target: CapturedFrame[],
  clone: CapturedFrame[],
) {
  const root = testInfo.outputPath("parity", name);
  persistFrames(root, "target", target);
  persistFrames(root, "clone", clone);
  const records = alignFrames(target, clone).map(({ index, target: targetFrame, clone: cloneFrame }) => {
    const comparison = compareFrame(targetFrame.image, cloneFrame.image);
    if (comparison.ratio >= .01) {
      const diffDirectory = join(root, "diff");
      mkdirSync(diffDirectory, { recursive: true });
      writeFileSync(join(diffDirectory, `${String(index).padStart(5, "0")}.png`), comparison.diffImage);
    }
    return {
      frame: index,
      targetTimestamp: targetFrame.timestamp,
      cloneTimestamp: cloneFrame.timestamp,
      targetScrollY: targetFrame.scrollY,
      cloneScrollY: cloneFrame.scrollY,
      changedPixels: comparison.changedPixels,
      ratio: comparison.ratio,
      bounds: comparison.bounds,
      intersectsWebGL: comparison.intersectsWebGL,
    };
  });
  mkdirSync(root, { recursive: true });
  writeFileSync(join(root, "summary.json"), JSON.stringify({
    name,
    targetFrames: target.length,
    cloneFrames: clone.length,
    comparedFrames: records.length,
    records,
  }, null, 2));
  return records;
}

test.describe("opening frame stream", () => {
  test.skip(({ browserName }) => browserName !== "chromium", "CDP screencast requires Chromium");

  test("first visit captures every produced desktop frame", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Desktop opening contract");
    const pair = await deterministicPair(page);
    const [target, clone] = await Promise.all([
      captureOpening(pair.target, targetUrl),
      captureOpening(pair.clone, cloneUrl),
    ]);
    const records = compareAndPersist(testInfo, "opening-first", target, clone);
    expect(target.length).toBeGreaterThan(5);
    expect(clone.length).toBeGreaterThan(5);
    expect(records.length).toBeGreaterThan(5);
  });

  test("repeat visit records the shortened opening", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "Desktop opening contract");
    const pair = await deterministicPair(page);
    const [target, clone] = await Promise.all([
      captureOpening(pair.target, targetUrl, true),
      captureOpening(pair.clone, cloneUrl, true),
    ]);
    compareAndPersist(testInfo, "opening-repeat", target, clone);
    expect(target.length).toBeGreaterThan(5);
    expect(clone.length).toBeGreaterThan(5);
  });
});

test("records and compares the complete scroll animation", async ({ page }, testInfo) => {
  const pair = await deterministicPair(page);
  await Promise.all([
    pair.target.goto(targetUrl, { waitUntil: "domcontentloaded" }),
    pair.clone.goto(cloneUrl, { waitUntil: "domcontentloaded" }),
  ]);
  const [target, clone] = await Promise.all([
    captureScroll(pair.target),
    captureScroll(pair.clone),
  ]);
  const records = compareAndPersist(testInfo, `scroll-${testInfo.project.name}`, target, clone);
  expect(target.length).toBeGreaterThan(10);
  expect(clone.length).toBeGreaterThan(10);
  expect(records.at(-1)?.targetScrollY).toBeGreaterThan(0);
  expect(records.at(-1)?.cloneScrollY).toBeGreaterThan(0);
});

test("matches final document geometry without horizontal overflow", async ({ page }) => {
  await installDeterminism(page);
  await page.goto(cloneUrl);
  await page.waitForFunction(() => {
    const layer = document.querySelector<HTMLElement>("[data-transition-layer]");
    return !layer || layer.getBoundingClientRect().bottom <= 1;
  });
  const geometry = await page.evaluate(() => ({
    viewport: [innerWidth, innerHeight],
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
    sectionTops: [...document.querySelectorAll("main > section")].map((section) => ({
      id: section.id,
      top: section.getBoundingClientRect().top + scrollY,
      height: section.getBoundingClientRect().height,
    })),
  }));
  const target = await page.context().newPage();
  await installDeterminism(target);
  await target.goto(targetUrl, { waitUntil: "domcontentloaded" });
  await target.waitForTimeout(10_000);
  const targetGeometry = await target.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
    sectionTops: [...document.querySelectorAll("section")].map((section) => ({
      top: section.getBoundingClientRect().top + scrollY,
      height: section.getBoundingClientRect().height,
      text: section.textContent?.trim().replace(/\s+/g, " ").slice(0, 24),
    })),
  }));
  expect(geometry.width).toBe(geometry.viewport[0]);
  expect(targetGeometry.width).toBe(geometry.viewport[0]);
  expect(
    Math.abs(geometry.height - targetGeometry.height),
    `clone=${JSON.stringify(geometry)}, target=${JSON.stringify(targetGeometry)}`,
  ).toBeLessThanOrEqual(2);
});
