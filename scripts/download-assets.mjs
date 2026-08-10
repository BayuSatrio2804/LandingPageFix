import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const manifestPath = resolve("docs/research/assets.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const failures = [];

async function existsWithContent(path) {
  try {
    return (await stat(path)).size > 0;
  } catch {
    return false;
  }
}

async function download(asset) {
  const outputPath = resolve(asset.localPath);
  await mkdir(dirname(outputPath), { recursive: true });

  if (await existsWithContent(outputPath)) {
    return;
  }

  const response = await fetch(asset.url, {
    headers: { "User-Agent": "JeskoJetsClone/1.0 asset-research" },
  });

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }

  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength === 0) {
    throw new Error("empty response body");
  }

  await writeFile(outputPath, bytes);
}

let cursor = 0;

async function worker() {
  while (cursor < manifest.length) {
    const asset = manifest[cursor++];
    try {
      await download(asset);
      process.stdout.write(`downloaded ${asset.localPath}\n`);
    } catch (error) {
      failures.push({
        url: asset.url,
        localPath: asset.localPath,
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }
}

await Promise.all(Array.from({ length: Math.min(4, manifest.length) }, worker));

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(`${failure.url} -> ${failure.localPath}: ${failure.message}`);
  }
  process.exitCode = 1;
} else {
  console.log(`downloaded ${manifest.length} assets`);
}
