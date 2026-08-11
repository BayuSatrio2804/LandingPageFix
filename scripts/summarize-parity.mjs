import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? "test-results/parity";

function findSummaries(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return findSummaries(path);
    return entry.name === "summary.json" ? [path] : [];
  });
}

const rows = findSummaries(root).map((path) => {
  const summary = JSON.parse(readFileSync(path, "utf8"));
  const ratios = summary.records.map((record) => record.ratio);
  return {
    name: summary.name,
    target: summary.targetFrames,
    clone: summary.cloneFrames,
    compared: summary.comparedFrames,
    average: ratios.reduce((total, ratio) => total + ratio, 0) / Math.max(1, ratios.length),
    worst: Math.max(0, ...ratios),
    path,
  };
});

if (!rows.length) {
  console.error(`No parity summaries found below ${root}`);
  process.exitCode = 1;
} else {
  console.table(rows.map((row) => ({
    capture: row.name,
    targetFrames: row.target,
    cloneFrames: row.clone,
    comparedFrames: row.compared,
    averageDiff: `${(row.average * 100).toFixed(3)}%`,
    worstDiff: `${(row.worst * 100).toFixed(3)}%`,
  })));
}
