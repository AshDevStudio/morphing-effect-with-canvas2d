import { TOTAL_STATES } from "./constants";

export function normalize(value: number, min: number, max: number) {
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

export function calculateShortestPath(start: number, end: number) {
  const directDiff = end - start;
  const throughTopDiff = end + TOTAL_STATES - start;
  const throughBottomDiff = end - (start + TOTAL_STATES);

  const diffs = [directDiff, throughTopDiff, throughBottomDiff];
  const absDiffs = diffs.map(Math.abs);
  const minDiff = Math.min(...absDiffs);

  return diffs[absDiffs.indexOf(minDiff)];
}