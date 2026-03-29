export const TOTAL_STATES = 5;
export const FRAMES_PER_TRANSITION = 24;
export const CANVAS_SIZE = 720;

export const SWITCHER_ITEMS = [
  { state: 4, color: "#D3D5D4" },
  { state: 5, color: "#A2C5AC" },
  { state: 1, color: "#9DB5B2" },
  { state: 2, color: "#878E99" },
  { state: 3, color: "#7F6A93" },
] as const;

export function getSequencePaths() {
  const transitions = ["1-2", "2-3", "3-4", "4-5", "5-1"];

  return transitions.flatMap((transition) =>
    Array.from({ length: FRAMES_PER_TRANSITION }, (_, index) => {
      const frame = index.toString().padStart(2, "0");
      return `/morphing/${transition}/${transition}${frame}.jpg`;
    }),
  );
}