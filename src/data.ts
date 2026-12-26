export type TaskKey = 'counter' | 'sink' | 'pantry' | 'drawer' | 'bimanual' | 'mobile';

export interface TaskFamily {
  key: TaskKey;
  name: string;
  blurb: string;
  seedPrice: number;
  avgSec: number;
  perHousehold: number;
  baseGen: number;
}

export const TASKS: TaskFamily[] = [
  { key: 'counter', name: 'Kitchen counter-clearing', blurb: 'Clear cluttered counters into cabinets, bins, and sinks', seedPrice: 42, avgSec: 85, perHousehold: 6, baseGen: 62 },
  { key: 'sink', name: 'Sink loading & rinsing', blurb: 'Scrape, stack, and rack dishes at the sink', seedPrice: 48, avgSec: 110, perHousehold: 5, baseGen: 66 },
  { key: 'pantry', name: 'Pantry stow & retrieve', blurb: 'Place groceries and dry goods on crowded shelves', seedPrice: 39, avgSec: 75, perHousehold: 7, baseGen: 58 },
  { key: 'drawer', name: 'Drawer organizing', blurb: 'Sort utensils and small objects into drawers', seedPrice: 44, avgSec: 95, perHousehold: 6, baseGen: 60 },
  { key: 'bimanual', name: 'Bimanual meal prep', blurb: 'Two-handed cutting, holding, and plating', seedPrice: 65, avgSec: 150, perHousehold: 4, baseGen: 71 },
  { key: 'mobile', name: 'Mobile whole-home tidy', blurb: 'Long-horizon pick-and-place across rooms', seedPrice: 78, avgSec: 190, perHousehold: 4, baseGen: 74 },
];

export interface Region {
  key: string;
  name: string;
  fee: number;
}

export const REGIONS: Region[] = [
  { key: 'NA', name: 'North America', fee: 0 },
  { key: 'WE', name: 'Western Europe', fee: 850 },
  { key: 'LATAM', name: 'Latin America', fee: 950 },
  { key: 'SA', name: 'South Asia', fee: 1100 },
  { key: 'EA', name: 'East Asia', fee: 900 },
  { key: 'SEA', name: 'Southeast Asia', fee: 1000 },
  { key: 'MENA', name: 'MENA', fee: 1150 },
  { key: 'SSA', name: 'Sub-Saharan Africa', fee: 1250 },
];

export interface Format {
  key: string;
  name: string;
  fee: number;
  note: string;
}

export const FORMATS: Format[] = [
  { key: 'lerobot', name: 'LeRobot v2.1', fee: 0, note: 'Hugging Face-native episodes' },
  { key: 'oxe', name: 'Open X-Embodiment', fee: 450, note: 'TFDS shards, aligned action space' },
  { key: 'rdt', name: 'RDT-1B / RDT-2 bundle', fee: 450, note: 'Wrist-pose + gripper-state bins' },
  { key: 'raw', name: 'Raw + calibration bundle', fee: 600, note: 'RGBD, scene scan, extrinsics, sync logs' },
];

export interface Seed {
  id: string;
  task: TaskKey;
  region: string;
  city: string;
  household: string;
  lighting: string;
  objects: string;
  sec: number;
  quality: number;
  residualMm: number;
  latencyMs: number;
  syncMs: number;
  depthMm: number;
  collector: string;
  amplification: number;
  contactSegments: number;
  scan: string;
}

export const SEEDS: Seed[] = [
  { id: 'GF-4821-K0', task: 'counter', region: 'North America', city: 'Austin', household: 'Family home, 4-person', lighting: 'Daylight, north window', objects: 'ceramic mug, cutting board, mail pile', sec: 82, quality: 94, residualMm: 0.8, latencyMs: 7, syncMs: 1.1, depthMm: 1.2, collector: 'Gold · 312 demos', amplification: 24, contactSegments: 6, scan: 'Gaussian-splat ready' },
  { id: 'GF-4822-K1', task: 'counter', region: 'South Asia', city: 'Pune', household: 'Compact flat, granite counter', lighting: 'Warm evening, mixed LED', objects: 'steel tiffin, spice jars, cloth', sec: 91, quality: 89, residualMm: 1.1, latencyMs: 8, syncMs: 1.4, depthMm: 1.3, collector: 'Gold · 208 demos', amplification: 21, contactSegments: 7, scan: 'Gaussian-splat ready' },
  { id: 'GF-4823-S2', task: 'sink', region: 'Western Europe', city: 'Lyon', household: 'Old-town apartment', lighting: 'Daylight + under-cabinet', objects: 'cast-iron pan, wine glasses', sec: 118, quality: 96, residualMm: 0.7, latencyMs: 7, syncMs: 0.9, depthMm: 1.1, collector: 'Platinum · 540 demos', amplification: 27, contactSegments: 9, scan: 'Gaussian-splat ready' },
  { id: 'GF-4824-P3', task: 'pantry', region: 'Latin America', city: 'Mexico City', household: 'Family home, pantry closet', lighting: 'Single warm bulb', objects: 'bulk grain bags, glass jars', sec: 74, quality: 87, residualMm: 1.3, latencyMs: 9, syncMs: 1.6, depthMm: 1.5, collector: 'Silver · 96 demos', amplification: 19, contactSegments: 5, scan: 'Gaussian-splat ready' },
  { id: 'GF-4825-D4', task: 'drawer', region: 'East Asia', city: 'Osaka', household: 'Studio apartment', lighting: 'Diffused daylight', objects: 'chopsticks, stationery, cables', sec: 97, quality: 92, residualMm: 0.9, latencyMs: 8, syncMs: 1.2, depthMm: 1.2, collector: 'Gold · 271 demos', amplification: 22, contactSegments: 8, scan: 'Gaussian-splat ready' },
  { id: 'GF-4826-B5', task: 'bimanual', region: 'Southeast Asia', city: 'Jakarta', household: 'Shared flat, open kitchen', lighting: 'Warm evening', objects: 'melon, knife, bowl, towel', sec: 152, quality: 90, residualMm: 1.0, latencyMs: 8, syncMs: 1.3, depthMm: 1.4, collector: 'Gold · 189 demos', amplification: 26, contactSegments: 12, scan: 'Gaussian-splat ready' },
  { id: 'GF-4827-M6', task: 'mobile', region: 'North America', city: 'Portland', household: 'Two-story house', lighting: 'Mixed, room to room', objects: 'laundry, toys, mugs', sec: 205, quality: 85, residualMm: 1.6, latencyMs: 9, syncMs: 1.8, depthMm: 1.6, collector: 'Silver · 74 demos', amplification: 18, contactSegments: 10, scan: 'Multi-room scan, splat ready' },
  { id: 'GF-4828-K7', task: 'counter', region: 'MENA', city: 'Amman', household: 'Extended-family home', lighting: 'Bright afternoon', objects: 'brass tray, teacups, bread', sec: 88, quality: 91, residualMm: 1.0, latencyMs: 8, syncMs: 1.2, depthMm: 1.3, collector: 'Gold · 233 demos', amplification: 23, contactSegments: 6, scan: 'Gaussian-splat ready' },
  { id: 'GF-4829-S8', task: 'sink', region: 'Sub-Saharan Africa', city: 'Nairobi', household: 'Courtyard home', lighting: 'Open shade, daylight', objects: 'aluminum pots, plastic basins', sec: 126, quality: 88, residualMm: 1.2, latencyMs: 9, syncMs: 1.5, depthMm: 1.5, collector: 'Silver · 118 demos', amplification: 20, contactSegments: 9, scan: 'Gaussian-splat ready' },
  { id: 'GF-4830-P9', task: 'pantry', region: 'Western Europe', city: 'Lisbon', household: 'Walk-up flat', lighting: 'Late evening, LED', objects: 'pasta boxes, olive oil, tins', sec: 79, quality: 93, residualMm: 0.8, latencyMs: 7, syncMs: 1.0, depthMm: 1.2, collector: 'Gold · 305 demos', amplification: 25, contactSegments: 5, scan: 'Gaussian-splat ready' },
];

export const EVIDENCE = [
  { value: '10,000+ hrs', label: 'of open UMI-style demos behind RDT-2’s zero-shot generalization' },
  { value: '128 vs 74', label: 'EgoMimic: 2h robot + 1h human demos beat 3h robot-only training' },
  { value: '15 platforms', label: 'human-to-robot conversion demonstrated in Qwen-RobotManip' },
  { value: '829 hrs', label: 'of precisely tracked consumer-device capture in EgoDex' },
];

export interface PipeStep {
  icon: 'rig' | 'checklist' | 'shield' | 'box';
  title: string;
  text: string;
}

export const PIPELINE: PipeStep[] = [
  { icon: 'rig', title: 'Rig kits ship to collectors', text: 'Standardized handheld rigs — parallel gripper, calibrated RGBD wrist camera, IMU, trigger. A $250-class BOM keeps the whole fleet embodiment-agnostic by construction.' },
  { icon: 'checklist', title: 'Guided capture, protocol-enforced', text: 'Paid collectors follow in-app task scripts. Scene, lighting, and object-diversity checklists gate every demo; calibration rigor lives in hardware and app, not on-site supervision.' },
  { icon: 'shield', title: 'QA, scoring, and curation', text: 'Calibration-residual gates, outlier filtering, clip-level quality scoring, and cross-source harmonization — curation run as a first-class engineering pipeline.' },
  { icon: 'box', title: 'Cross-embodiment delivery', text: 'Episodes land in your training format with hand-eye extrinsics, gripper latency, sync logs, and consent metadata attached to every clip.' },
];

export const SHIPS_WITH: string[] = [
  'Wrist-pose trajectory + gripper state — action-ready and embodiment-agnostic',
  'RGBD streams with calibrated intrinsics and sync logs',
  'Scene scan per episode — a Gaussian-splat-ready amplification substrate',
  'Hand-eye extrinsics and gripper-latency calibration bundle',
  'Protocol checklist record and collector-tier history',
  'Consent, rights, and provenance metadata per clip',
];

export const HONESTY: string[] = [
  'Embodiment-agnostic is not gap-free. We ship the calibration and hand-eye metadata that policy-side bridging needs — and we do not promise zero-shot transfer to high-precision or whole-body tasks.',
  'Marginal utility is proven at the hour scale, not the 10,000th hour. We price per seed so you can stop ordering when your scaling curve flattens.',
  'If synthetic amplification ever needs only a handful of seeds per task family, our value shifts to protocol quality, diversity guarantees, rights management, and curation. We are built for that world too.',
];
