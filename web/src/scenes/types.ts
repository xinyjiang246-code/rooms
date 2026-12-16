import type { ReactNode } from 'react';

// A scene is data: layers back to front, a few hotspots, and a light tint.
// Layers are React nodes for now (placeholder art drawn in code). When real
// illustrations exist, a layer becomes { kind: 'image', src } and nothing
// else in the system changes.

export type Layer = {
  id: string;
  /** 0 = does not move, 1 = moves the most. Far layers move least. */
  depth: number;
  node: ReactNode;
};

export type Hotspot = {
  id: string;
  /** Position in percent of the scene box. */
  x: number;
  y: number;
  /** Size of the clickable circle, percent of scene width. */
  r: number;
  zh: { label: string; prompt: string };
  en: { label: string; prompt: string };
  /** What the thing is made of: this decides the sound it makes when touched. */
  touch?: 'paper' | 'ceramic' | 'cloth' | 'metal' | 'wood';
};

/** A place in the drawing where a name card can stand: percent, bottom-centre. */
export type Seat = {
  x: number;
  y: number;
  /** Cards further back are a little smaller. */
  scale?: number;
  /** A card never stands perfectly straight. */
  tilt?: number;
};

/** A place to stand: the camera rests here when you are not looking at a thing. */
export type Stop = {
  id: string;
  /** Percent of the scene box, the point the camera centres on. */
  x: number;
  y: number;
  zh: string;
  en: string;
};

export type Scene = {
  image?: string;
  title?: { zh: string; en: string };
  cityId: string;
  /** Intrinsic aspect ratio of the scene art. */
  aspect: number;
  layers: Layer[];
  hotspots: Hotspot[];
  /** CSS colour laid over everything with mix-blend-mode, for the light. */
  tint: string;
  /** Where name cards can stand, and who prefers which place. */
  seats?: Seat[];
  prefer?: Record<string, number>;
  /** Where the reader's own pencil note falls. */
  you?: Seat;
  /** Three places to stand along this street, left to right. */
  stops?: Stop[];
};
