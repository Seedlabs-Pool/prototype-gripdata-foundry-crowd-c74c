export type Seed = {
  id: string;
  task: string;
  regionKey: string;
  place: string;
  household: string;
  durationSec: number;
  objects: number;
  qa: number;
  driftMm: number;
  syncMs: number;
  lighting: string;
  gripper: string;
  formats: string[];
  spark: number[];
  edge?: string;
};

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSpark(seed: number, n = 28): number[] {
  const rnd = mulberry32(seed);
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    let v = 0.58 + 0.22 * Math.sin(t * Math.PI * 1.6 + (seed % 7));
    if (t > 0.42 && t < 0.58) v -= 0.34;
    if (t > 0.72 && t < 0.84) v -= 0.26;
    v += (rnd() - 0.5) * 0.09;
    out.push(Math.max(0.05, Math.min(0.95, v)));
  }
  return out;
}

export const SEEDS: Seed[] = [
  {
    id: 'GD-4821', task: 'Counter → dishwasher', regionKey: 'se', place: 'Lisbon, Portugal',
    household: 'Studio flat, 1 occupant', durationSec: 222, objects: 11, qa: 94, driftMm: 0.4, syncMs: 0.8,
    lighting: 'Overhead LED, warm', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec', 'Open X-Embodiment'], spark: makeSpark(4821),
    edge: 'wet glass, towel occlusion',
  },
  {
    id: 'GD-4822', task: 'Counter → dishwasher', regionKey: 'ea', place: 'Osaka, Japan',
    household: 'Family home, 4 occupants', durationSec: 268, objects: 14, qa: 97, driftMm: 0.3, syncMs: 0.5,
    lighting: 'Morning side-light', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec'], spark: makeSpark(4822),
    edge: 'stacked ceramic bowls',
  },
  {
    id: 'GD-4833', task: 'Sink rinse & rack', regionKey: 'af', place: 'Lagos, Nigeria',
    household: 'Shared apartment, gas cooker', durationSec: 198, objects: 9, qa: 88, driftMm: 0.9, syncMs: 1.4,
    lighting: 'Single bulb, low lux', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'HDF5 + JSON sidecar'], spark: makeSpark(4833),
    edge: 'low-light pass, 41 lux',
  },
  {
    id: 'GD-4847', task: 'Counter → dishwasher', regionKey: 'na', place: 'Austin, USA',
    household: 'Suburban house, granite island', durationSec: 240, objects: 16, qa: 95, driftMm: 0.4, syncMs: 0.6,
    lighting: 'Recessed LEDs, bright', gripper: 'GD-Wide 2F · 120mm stroke',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec', 'Open X-Embodiment'], spark: makeSpark(4847),
  },
  {
    id: 'GD-4851', task: 'Fridge load-out', regionKey: 'ne', place: 'Kraków, Poland',
    household: 'Pre-war block, narrow counter', durationSec: 205, objects: 8, qa: 92, driftMm: 0.6, syncMs: 0.9,
    lighting: 'North window, diffuse', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec'], spark: makeSpark(4851),
    edge: 'cluttered sink, overlapping objects',
  },
  {
    id: 'GD-4862', task: 'Pantry restock', regionKey: 'la', place: 'Bogotá, Colombia',
    household: 'Sixth-floor apartment', durationSec: 231, objects: 12, qa: 90, driftMm: 0.7, syncMs: 1.1,
    lighting: 'Mixed daylight', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'Open X-Embodiment'], spark: makeSpark(4862),
  },
  {
    id: 'GD-4870', task: 'Sink rinse & rack', regionKey: 'sa', place: 'Chennai, India',
    household: 'Joint-family kitchen, steel utensils', durationSec: 254, objects: 18, qa: 93, driftMm: 0.5, syncMs: 0.7,
    lighting: 'Tube lighting, warm', gripper: 'GD-Soft 2F · 60mm compliant tips',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec'], spark: makeSpark(4870),
    edge: 'reflective steel dishware',
  },
  {
    id: 'GD-4884', task: 'Counter → dishwasher', regionKey: 'se', place: 'Turin, Italy',
    household: 'Rental studio, marble top', durationSec: 212, objects: 10, qa: 96, driftMm: 0.3, syncMs: 0.4,
    lighting: 'Pendant lamp, warm', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec', 'HDF5 + JSON sidecar'], spark: makeSpark(4884),
  },
  {
    id: 'GD-4890', task: 'Bimanual meal prep', regionKey: 'ea', place: 'Seoul, South Korea',
    household: 'Officetel, induction hub', durationSec: 189, objects: 9, qa: 95, driftMm: 0.4, syncMs: 0.6,
    lighting: 'Cool LED strip', gripper: 'GD-Soft 2F · 60mm compliant tips',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec'], spark: makeSpark(4890),
    edge: 'knife-adjacent bimanual coordination',
  },
  {
    id: 'GD-4903', task: 'Counter → dishwasher', regionKey: 'ne', place: 'Manchester, UK',
    household: 'Terrace house, north light', durationSec: 226, objects: 12, qa: 91, driftMm: 0.6, syncMs: 0.8,
    lighting: 'Overcast daylight', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'Open X-Embodiment'], spark: makeSpark(4903),
  },
  {
    id: 'GD-4917', task: 'Mobile tidying lap', regionKey: 'af', place: 'Nairobi, Kenya',
    household: 'Cement counter, charcoal stove', durationSec: 243, objects: 13, qa: 87, driftMm: 1.0, syncMs: 1.6,
    lighting: 'Open-flame adjacency', gripper: 'GD-Wide 2F · 120mm stroke',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec'], spark: makeSpark(4917),
    edge: 'open-flame adjacency, multi-surface lap',
  },
  {
    id: 'GD-4921', task: 'Pantry restock', regionKey: 'la', place: 'Monterrey, Mexico',
    household: 'Family kitchen, tiled counter', durationSec: 218, objects: 15, qa: 92, driftMm: 0.5, syncMs: 0.9,
    lighting: 'Afternoon sun, hard', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec'], spark: makeSpark(4921),
    edge: 'hard shadows, glare',
  },
  {
    id: 'GD-4938', task: 'Fridge load-out', regionKey: 'ea', place: 'Jakarta, Indonesia',
    household: 'Warung-style home kitchen', durationSec: 262, objects: 17, qa: 89, driftMm: 0.8, syncMs: 1.2,
    lighting: 'Humid, lens fog risk', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'HDF5 + JSON sidecar'], spark: makeSpark(4938),
    edge: 'high humidity, lens fogging',
  },
  {
    id: 'GD-4944', task: 'Counter → dishwasher', regionKey: 'me', place: 'Cairo, Egypt',
    household: 'Balcony-adjacent kitchen', durationSec: 207, objects: 11, qa: 90, driftMm: 0.7, syncMs: 1.0,
    lighting: 'Hard direct sunlight', gripper: 'GD-Std 2F · 80mm stroke',
    formats: ['LeRobot v2.1', 'RDT-2 UMI spec', 'Open X-Embodiment'], spark: makeSpark(4944),
    edge: 'hard sunlight, high dynamic range',
  },
];

export const REGIONS = [
  { id: 'ne', name: 'Northern Europe', collectors: 42 },
  { id: 'se', name: 'Southern Europe', collectors: 38 },
  { id: 'na', name: 'North America', collectors: 55 },
  { id: 'la', name: 'Latin America', collectors: 47 },
  { id: 'ea', name: 'East Asia', collectors: 51 },
  { id: 'sa', name: 'South Asia', collectors: 44 },
  { id: 'af', name: 'Sub-Saharan Africa', collectors: 33 },
  { id: 'me', name: 'Middle East & N. Africa', collectors: 21 },
];

export const TASK_FAMILIES = [
  { id: 'kc', name: 'Kitchen counter-clearing', desc: 'Clear cluttered counters into rack or dishwasher', seedPrice: 86, avgMin: 3.9 },
  { id: 'sd', name: 'Sink-to-dishwasher cycle', desc: 'Scrape, rinse, and rack a full load', seedPrice: 112, avgMin: 5.4 },
  { id: 'pr', name: 'Pantry & cabinet restock', desc: 'Unbox, sort, and shelve groceries', seedPrice: 94, avgMin: 4.6 },
  { id: 'bp', name: 'Bimanual meal prep', desc: 'Two-rig coordinated cutting and assembly', seedPrice: 138, avgMin: 7.2 },
  { id: 'mt', name: 'Mobile whole-body tidying', desc: 'HoMMI-style multi-surface lap, egocentric + global sensing', seedPrice: 165, avgMin: 9.8 },
];

export const FORMATS = ['LeRobot v2.1', 'RDT-2 UMI spec', 'Open X-Embodiment', 'HDF5 + JSON sidecar'];

export const PIPELINE_STAGES = [
  { name: 'Calibration audit', detail: 'Hand-eye extrinsics, AprilTag re-verification, IMU–camera sync', metric: '99.2% of rigs within 0.6mm drift' },
  { name: 'Protocol compliance', detail: 'Scene, lighting, and object-diversity checklists per clip', metric: '97.8% pass first review' },
  { name: 'Outlier filtering', detail: 'Trajectory jerk, gripper slip, and occlusion spike detection', metric: '3.1% of clips quarantined' },
  { name: 'Clip-level QA scoring', detail: 'Success, clarity, and contact quality scored 0–100', metric: 'Mean clip score 91.4' },
  { name: 'Cross-embodiment harmonization', detail: 'Action-space conversion into your training formats', metric: '15 target embodiments supported' },
];

export const EVIDENCE = [
  { stat: '128 vs 74', title: 'Co-training wins', detail: '2h robot + 1h human demos outscored 3h robot-only training on Object-in-Bowl. One hour of hand data beat one hour of robot data.', source: 'EgoMimic' },
  { stat: '−47%', title: 'Hand data is load-bearing', detail: 'Removing human hand data from co-training dropped task score by 47% in the same study — favorable scaling for exactly the data this foundry mints.', source: 'EgoMimic' },
  { stat: '10,000+ hrs', title: 'The UMI recipe, proven end-to-end', detail: 'RDT-2 assembled 10k+ hours of embodiment-agnostic open demos; its 7B policy zero-shot generalized to unseen objects, scenes, instructions, and platforms.', source: 'RDT-2' },
  { stat: '$250 · 15 min', title: 'Rig economics work', detail: 'A $250 standardized rig collected 100 demos in 15 minutes at near-100% success — hardware-embedded rigor can substitute for on-site professionals.', source: 'Twist2' },
  { stat: '829 hrs', title: 'Crowd precision is possible', detail: 'EgoDex sustained precisely-tracked manipulation across 829 hours and 194 tabletop tasks from a consumer headset with on-device SLAM.', source: 'EgoDex' },
  { stat: '15 platforms', title: 'Cross-embodiment conversion at scale', detail: 'Qwen-RobotManip converted egocentric human demos into robot trajectories across 15 platforms — built from open and external human data.', source: 'Qwen-RobotManip' },
];
