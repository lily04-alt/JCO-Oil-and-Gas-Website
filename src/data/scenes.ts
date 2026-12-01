// Background stage scenes (brief §3). Positions are fractions of the viewport (object-cover, centred).
export interface Scene {
  id: number;
  base: string; // images/scenes/scene-N  → -768/-1280/-2560.webp
  alt: string;
  video?: { webm?: string; mp4?: string }; // optional loops in public/media
  steam: { x: number; y: number; scale?: number }[];
  flare?: { x: number; y: number };
  tags: { x: number; y: number; label: string }[];
  hudStep: number; // which supply-chain node is "live"
  position?: string; // object-position
}

export const scenes: Scene[] = [
  {
    id: 1,
    base: 'images/scenes/scene-1',
    alt: 'Representative image: wide daylight view of a refinery with distillation columns and storage tanks',
    steam: [{ x: 0.62, y: 0.42, scale: 0.6 }, { x: 0.86, y: 0.5, scale: 0.5 }],
    flare: { x: 0.88, y: 0.47 },
    tags: [
      { x: 0.66, y: 0.52, label: 'VALVE · ATEX' },
      { x: 0.84, y: 0.66, label: 'TANK · 20,000 BBL' },
    ],
    hudStep: 0,
  },
  {
    id: 2,
    base: 'images/scenes/scene-2',
    alt: 'Representative image: close view of process pipework, valves and equipment',
    steam: [{ x: 0.7, y: 0.3, scale: 0.7 }],
    tags: [
      { x: 0.46, y: 0.13, label: 'PUMP · 100 L/MIN' },
      { x: 0.72, y: 0.13, label: 'FLANGE · ANSI 300' },
    ],
    hudStep: 2,
  },
  {
    id: 3,
    base: 'images/scenes/scene-3',
    alt: 'Representative image: offshore production platform and supply vessel at sea under a clear sky',
    steam: [{ x: 0.84, y: 0.42, scale: 0.7 }],
    tags: [
      { x: 0.55, y: 0.15, label: 'OFFSHORE · SPARES SUPPLY' },
      { x: 0.8, y: 0.3, label: 'LIFTING · RIGGING' },
    ],
    hudStep: 3,
  },
];

export const hudNodes = ['REQUIREMENT', 'SOURCING', 'SUPPLY', 'EXECUTION'];
