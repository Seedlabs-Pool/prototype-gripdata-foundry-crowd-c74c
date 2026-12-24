export type TaskFamily = {
  key: string;
  name: string;
  blurb: string;
  unitPrice: number;
  contactFactor: number;
  weeklyPerRegion: number;
  avgSec: number;
};

export const TASK_FAMILIES: TaskFamily[] = [
  {
    key: "counter",
    name: "Kitchen counter-clearing",
    blurb: "Cluttered counters into sink or bin — the canonical seed task with high scene variance.",
    unitPrice: 18,
    contactFactor: 6,
    weeklyPerRegion: 90,
    avgSec: 104,
  },
  {
    key: "dishwasher",
    name: "Dishwasher loading",
    blurb: "Grasp, orient, and rack placement under partial observability.",
    unitPrice: 22,
    contactFactor: 8,
    weeklyPerRegion: 70,
    avgSec: 148,
  },
  {
    key: "pantry",
    name: "Pantry pick & stow",
    blurb: "Shelf-height variance, label-facing stows, occluded picks.",
    unitPrice: 16,
    contactFactor: 5,
    weeklyPerRegion: 110,
    avgSec: 92,
  },
  {
    key: "laundry",
    name: "Laundry fold & stage",
    blurb: "Deformables — the richest contact dynamics for downstream amplification.",
    unitPrice: 26,
    contactFactor: 9,
    weeklyPerRegion: 55,
    avgSec: 186,
  },
  {
    key: "bimanual",
    name: "Bimanual countertop prep",
    blurb: "Dual synchronized rigs, long-horizon scripts, whole-scene RGBD scans.",
    unitPrice: 34,
    contactFactor: 11,
    weeklyPerRegion: 40,
    avgSec: 214,
  },
];

export const REGIONS = [
  { key: "na", name: "North America" },
  { key: "weu", name: "Western Europe" },
  { key: "latam", name: "Latin America" },
  { key: "sa", name: "South Asia" },
  { key: "sea", name: "Southeast Asia" },
  { key: "ea", name: "East Asia" },
  { key: "mena", name: "MENA" },
  { key: "ssa", name: "Sub-Saharan Africa" },
];

export const FORMATS = [
  { key: "lerobot", name: "LeRobot v2.1" },
  { key: "oxe", name: "Open X-Embodiment" },
  { key: "rdt", name: "RDT-1B action spec" },
  { key: "umi", name: "Raw UMI (wrist pose + gripper)" },
  { key: "rlds", name: "RLDS / TFRecord" },
];

export type SeedDemo = {
  id: string;
  task: string;
  scene: string;
  region: string;
  durationSec: number;
  quality: number;
  driftMm: number;
  gripper: string;
  objects: number;
  segments: number;
  horizon: string;
  collector: string;
};

export const SEED_DEMOS: SeedDemo[] = [
  {
    id: "SEED-2214",
    task: "counter",
    scene: "Galley kitchen — 34 m² flat, Lisbon",
    region: "weu",
    durationSec: 96,
    quality: 94,
    driftMm: 1.2,
    gripper: "Std parallel-jaw (UMI spec)",
    objects: 11,
    segments: 6,
    horizon: "Single-stage",
    collector: "M. Almeida · tier 2",
  },
  {
    id: "SEED-2219",
    task: "counter",
    scene: "Open-air kitchen — family compound, Kandy",
    region: "sa",
    durationSec: 118,
    quality: 88,
    driftMm: 2.1,
    gripper: "Std parallel-jaw (UMI spec)",
    objects: 14,
    segments: 8,
    horizon: "Single-stage",
    collector: "S. Perera · tier 1",
  },
  {
    id: "SEED-2233",
    task: "dishwasher",
    scene: "Suburban kitchen — townhouse, Austin",
    region: "na",
    durationSec: 152,
    quality: 91,
    driftMm: 1.6,
    gripper: "Std parallel-jaw (UMI spec)",
    objects: 9,
    segments: 11,
    horizon: "Long-horizon",
    collector: "J. Whitfield · tier 3",
  },
  {
    id: "SEED-2241",
    task: "pantry",
    scene: "Corner shelf — apartment, Osaka",
    region: "ea",
    durationSec: 88,
    quality: 90,
    driftMm: 1.1,
    gripper: "Std parallel-jaw (UMI spec)",
    objects: 7,
    segments: 5,
    horizon: "Single-stage",
    collector: "K. Mori · tier 2",
  },
  {
    id: "SEED-2250",
    task: "laundry",
    scene: "Laundry room — duplex, Guadalajara",
    region: "latam",
    durationSec: 204,
    quality: 86,
    driftMm: 2.4,
    gripper: "Wide-pad parallel-jaw",
    objects: 6,
    segments: 14,
    horizon: "Long-horizon",
    collector: "L. Cárdenas · tier 1",
  },
  {
    id: "SEED-2258",
    task: "counter",
    scene: "Studio kitchenette — HDB flat, Singapore",
    region: "sea",
    durationSec: 79,
    quality: 93,
    driftMm: 0.9,
    gripper: "Std parallel-jaw (UMI spec)",
    objects: 8,
    segments: 5,
    horizon: "Single-stage",
    collector: "P. Tan · tier 3",
  },
  {
    id: "SEED-2266",
    task: "bimanual",
    scene: "Prep counter — shared flat, Berlin",
    region: "weu",
    durationSec: 231,
    quality: 89,
    driftMm: 1.8,
    gripper: "Dual synchronized rigs",
    objects: 12,
    segments: 16,
    horizon: "Bimanual, long-horizon",
    collector: "A. Brandt · tier 2",
  },
  {
    id: "SEED-2272",
    task: "pantry",
    scene: "Pantry closet — villa, Riyadh",
    region: "mena",
    durationSec: 101,
    quality: 87,
    driftMm: 2.0,
    gripper: "Std parallel-jaw (UMI spec)",
    objects: 10,
    segments: 7,
    horizon: "Single-stage",
    collector: "F. Al-Harbi · tier 1",
  },
  {
    id: "SEED-2281",
    task: "dishwasher",
    scene: "Kitchen — township home, Nairobi",
    region: "ssa",
    durationSec: 165,
    quality: 85,
    driftMm: 2.2,
    gripper: "Std parallel-jaw (UMI spec)",
    objects: 13,
    segments: 12,
    horizon: "Long-horizon",
    collector: "W. Njeri · tier 2",
  },
];

export const fmt = (n: number): string => new Intl.NumberFormat("en-US").format(n);

/** Deterministic pseudo-random wrist-trajectory sparkline for a seed id. */
export function sparkPoints(seed: string, w: number, h: number): string {
  let s = 7;
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) % 9973;
  const n = 30;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    s = (s * 137 + 71) % 9973;
    const x = (i / (n - 1)) * w;
    const y = h - ((s / 9973) * 0.78 + 0.1) * h;
    pts.push(x.toFixed(1) + "," + y.toFixed(1));
  }
  return pts.join(" ");
}
