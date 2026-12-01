// Shared, mutable stage state (written by ScrollTrigger / pointer handlers, read in rAF loops).
export const stageState = {
  weights: [1, 0, 0] as number[],
  paused: false,
  parallax: { x: 0, y: 0 },
};
