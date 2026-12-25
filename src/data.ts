export type SeedDemo = {
  id: string;
  task: string;
  scene: string;
  region: string;
  household: string;
  durationSec: number;
  quality: number;
  depthCoverage: number;
  calibDriftMm: number;
  waypoints: number;
  gripperEvents: number;
  clutter: 'low' | 'medium' | 'high';
  lighting: string;
  amplification: number;
  formats: string[];
  consent: string;
};

export const TASKS = [
  'Kitchen counter-clearing',
  'Dish-to-rack loading',
  'Pantry stocking',
  'Drawer organizing',
  'Sink pre-rinse',
  'Tabletop bussing',
];

export const REGIONS: { name: string; note: string }[] = [
  { name: 'North America', note: 'US · Canada households' },
  { name: 'Latin America', note: 'MX · CO · BR' },
  { name: 'Europe', note: 'PT · PL · DE · UK' },
  { name: 'South Asia', note: 'IN · BD · PK' },
  { name: 'East Asia', note: 'JP · KR · SG' },
  { name: 'Sub-Saharan Africa', note: 'KE · NG · GH' },
  { name: 'MENA', note: 'AE · EG · TR' },
];

export const FORMATS: { name: string; note: string }[] = [
  { name: 'LeRobot v2.1', note: 'episodes, stats, videos' },
  { name: 'OpenX Embodiment', note: 'harmonized RLDS-style' },
  { name: 'RDT-1B shards', note: 'action chunks + state' },
  { name: 'Raw UMI HDF5', note: 'wrist pose + gripper' },
  { name: 'RLDS tfrecords', note: 'step-level streams' },
];

export const SEED_DEMOS: SeedDemo[] = [
  {
    id: 'GF-1042', task: 'Kitchen counter-clearing', scene: 'Galley kitchen · Portland, US', region: 'North America',
    household: 'H-2214', durationSec: 246, quality: 94, depthCoverage: 98, calibDriftMm: 0.6, waypoints: 1240,
    gripperEvents: 6, clutter: 'high', lighting: 'mixed daylight', amplification: 91,
    formats: ['LeRobot v2.1', 'OpenX Embodiment', 'RDT-1B shards', 'Raw UMI HDF5'], consent: 'Household release + CC-BY-SA',
  },
  {
    id: 'GF-1043', task: 'Kitchen counter-clearing', scene: 'Open-plan kitchen · Lisbon, PT', region: 'Europe',
    household: 'H-1187', durationSec: 212, quality: 88, depthCoverage: 96, calibDriftMm: 1.1, waypoints: 1080,
    gripperEvents: 5, clutter: 'medium', lighting: 'warm LED', amplification: 84,
    formats: ['LeRobot v2.1', 'OpenX Embodiment', 'RLDS tfrecords'], consent: 'Household release + CC-BY-SA',
  },
  {
    id: 'GF-1044', task: 'Dish-to-rack loading', scene: 'Compact kitchen · Pune, IN', region: 'South Asia',
    household: 'H-3402', durationSec: 268, quality: 91, depthCoverage: 97, calibDriftMm: 0.8, waypoints: 1310,
    gripperEvents: 9, clutter: 'high', lighting: 'daylight', amplification: 88,
    formats: ['LeRobot v2.1', 'RDT-1B shards', 'Raw UMI HDF5'], consent: 'Household release + CC-BY-SA',
  },
  {
    id: 'GF-1045', task: 'Pantry stocking', scene: 'Pantry closet · Kraków, PL', region: 'Europe',
    household: 'H-0955', durationSec: 190, quality: 86, depthCoverage: 95, calibDriftMm: 1.4, waypoints: 940,
    gripperEvents: 7, clutter: 'medium', lighting: 'cool LED', amplification: 79,
    formats: ['LeRobot v2.1', 'OpenX Embodiment'], consent: 'Household release + research-only',
  },
  {
    id: 'GF-1046', task: 'Drawer organizing', scene: 'Workshop drawer · Austin, US', region: 'North America',
    household: 'H-2760', durationSec: 174, quality: 90, depthCoverage: 99, calibDriftMm: 0.5, waypoints: 860,
    gripperEvents: 8, clutter: 'low', lighting: 'overhead LED', amplification: 86,
    formats: ['LeRobot v2.1', 'RDT-1B shards', 'RLDS tfrecords'], consent: 'Household release + CC-BY-SA',
  },
  {
    id: 'GF-1047', task: 'Sink pre-rinse', scene: 'Kitchen sink · Osaka, JP', region: 'East Asia',
    household: 'H-4118', durationSec: 233, quality: 89, depthCoverage: 94, calibDriftMm: 1.2, waypoints: 1150,
    gripperEvents: 11, clutter: 'medium', lighting: 'window light', amplification: 82,
    formats: ['LeRobot v2.1', 'OpenX Embodiment', 'Raw UMI HDF5'], consent: 'Household release + CC-BY-SA',
  },
  {
    id: 'GF-1048', task: 'Kitchen counter-clearing', scene: 'Studio kitchen · Nairobi, KE', region: 'Sub-Saharan Africa',
    household: 'H-5033', durationSec: 205, quality: 92, depthCoverage: 96, calibDriftMm: 0.9, waypoints: 1020,
    gripperEvents: 6, clutter: 'medium', lighting: 'daylight', amplification: 89,
    formats: ['LeRobot v2.1', 'OpenX Embodiment', 'RDT-1B shards'], consent: 'Household release + CC-BY-SA',
  },
  {
    id: 'GF-1049', task: 'Tabletop bussing', scene: 'Café counter · Bogotá, CO', region: 'Latin America',
    household: 'H-6421', durationSec: 287, quality: 87, depthCoverage: 93, calibDriftMm: 1.6, waypoints: 1420,
    gripperEvents: 14, clutter: 'high', lighting: 'mixed', amplification: 81,
    formats: ['LeRobot v2.1', 'RLDS tfrecords'], consent: 'Venue release + CC-BY-SA',
  },
  {
    id: 'GF-1050', task: 'Pantry stocking', scene: 'Apartment pantry · Seoul, KR', region: 'East Asia',
    household: 'H-3877', durationSec: 181, quality: 85, depthCoverage: 95, calibDriftMm: 1.3, waypoints: 900,
    gripperEvents: 6, clutter: 'low', lighting: 'LED strip', amplification: 77,
    formats: ['LeRobot v2.1', 'OpenX Embodiment'], consent: 'Household release + research-only',
  },
];

export const EVIDENCE = [
  {
    tag: 'EgoMimic', stat: '128 vs 74',
    label: 'Object-in-Bowl score: 2h robot + 1h human demos beat 3h robot-only',
    body: 'Co-training on human hand data outscored robot-only training, and removing hand data dropped task score by 47%. One hour of human data added more than one hour of robot data — a favorable scaling trend for exactly the seeds this foundry mints.',
  },
  {
    tag: 'RDT-2', stat: '10,000+ hrs',
    label: 'open UMI-style demos trained a 7B model with zero-shot generalization',
    body: 'An enhanced embodiment-agnostic UMI assembled a corpus that generalized to unseen objects, scenes, instructions, and even robotic platforms. The recipe works end-to-end.',
  },
  {
    tag: 'Qwen-RobotManip', stat: '15 platforms',
    label: 'human-to-robot trajectory synthesis across embodiments',
    body: 'Built from open datasets and human video with no proprietary data — external demo supply is a proven input, and cross-embodiment conversion holds at industrial scale.',
  },
  {
    tag: 'EgoDex', stat: '829 hrs',
    label: 'precisely-tracked human manipulation from consumer hardware',
    body: '194 tabletop tasks with paired 3D hand tracking from a headset — evidence that calibration rigor can live in hardware and app rather than on-site professionals.',
  },
];

export const LIMITS = [
  {
    title: 'We sell seeds, not hours',
    body: 'Amplification engines (WANDA-style Gaussian-splat reconstruction) multiply each demo. Every rig records RGBD and scene scans so each seed ships as a substrate — and our SLAs are priced on generalization gain per seed, not raw volume.',
  },
  {
    title: '“Embodiment-agnostic” is not gap-free',
    body: 'HoMMI shows egocentric sensing widens the human-to-robot gap for whole-body tasks. We ship the calibration and hand-eye metadata that policy-side bridging requires — and we do not claim zero-shot transfer to high-precision or high-torque work.',
  },
  {
    title: 'Marginal utility is only partially proven',
    body: 'EgoMimic’s favorable scaling is measured at the hour scale. Whether the 10,001st hour still beats the 10,000th is untested — so we price for the range the evidence actually covers.',
  },
];

export const PIPELINE = [
  {
    n: '01', title: 'Rig kits ship',
    body: 'Standardized handheld UMI rigs: fixed frame, parallel gripper, calibrated RGBD camera. Rigor is embedded in hardware — no on-site engineers required.',
  },
  {
    n: '02', title: 'Guided capture',
    body: 'Paid collectors follow in-app task scripts. Scene, lighting, and object diversity are enforced by checklists before a demo counts toward your order.',
  },
  {
    n: '03', title: 'QA & curation',
    body: 'Calibration checks, outlier filtering, clip-level quality scoring, and harmonization of heterogeneous sources into one aligned, cross-embodiment corpus.',
  },
  {
    n: '04', title: 'Cross-embodiment delivery',
    body: 'Wrist-pose trajectories plus gripper state in your training formats, with full calibration metadata for policy-side embodiment bridging.',
  },
];
