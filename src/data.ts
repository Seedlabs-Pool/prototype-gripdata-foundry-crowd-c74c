export interface Task {
  id: string;
  label: string;
  blurb: string;
  complexity: number;
  avgSeconds: number;
  hh: number;
}

export const TASKS: Task[] = [
  { id: 'counter', label: 'Kitchen counter clearing', blurb: 'Dishes, utensils and packaging scattered across the counter, cleared to sink or bin', complexity: 1.0, avgSeconds: 112, hh: 7 },
  { id: 'sink', label: 'Sink dish loading', blurb: 'Soaked items into rack or dishwasher, wet-contact dynamics', complexity: 1.15, avgSeconds: 168, hh: 6 },
  { id: 'drawer', label: 'Drawer and cabinet organizing', blurb: 'Cutlery, tools and containers sorted into storage', complexity: 1.25, avgSeconds: 176, hh: 6 },
  { id: 'pantry', label: 'Pantry restock', blurb: 'Cans, boxes and bottles into shelf slots with occluded placement', complexity: 1.1, avgSeconds: 152, hh: 5 },
  { id: 'bimanual', label: 'Bimanual counter prep', blurb: 'Two-handed holds and pours: bowls, whisks, measuring cups', complexity: 1.6, avgSeconds: 138, hh: 4 },
];

export interface Tier {
  id: string;
  label: string;
  mult: number;
  hhMult: number;
  countries: number;
  desc: string;
}

export const TIERS: Tier[] = [
  { id: 'standard', label: 'Standard', mult: 1.0, hhMult: 1.0, countries: 6, desc: 'Urban and suburban households across 6 countries' },
  { id: 'diverse', label: 'Diverse', mult: 1.25, hhMult: 1.6, countries: 14, desc: 'Income, climate and kitchen-layout spread across 14 countries' },
  { id: 'max', label: 'Maximum', mult: 1.55, hhMult: 2.2, countries: 23, desc: 'Full protocol: 23 countries, rare edge cases prioritized' },
];

export interface Format {
  id: string;
  label: string;
}

export const FORMATS: Format[] = [
  { id: 'lerobot', label: 'LeRobot v2' },
  { id: 'rlds', label: 'RLDS / Open X' },
  { id: 'umi', label: 'UMI HDF5' },
  { id: 'raw', label: 'Raw RGBD + scene scan' },
];

export const BASE_RATE = 38;

export interface Clip {
  id: string;
  task: string;
  scene: string;
  location: string;
  household: string;
  lighting: string;
  objects: string;
  duration: string;
  qa: number;
  sub: { label: string; v: number }[];
  depthRms: string;
  reproj: string;
  sync: string;
  gripper: string;
  formats: string[];
  splat: 'ready' | 'partial';
  note: string;
  path: string;
  s: [number, number];
  e: [number, number];
  grip: number[];
  hue: number;
}

export const CLIPS: Clip[] = [
  {
    id: 'KC-0417',
    task: 'Counter clearing to sink',
    scene: 'Breakfast cleanup, gas stove',
    location: 'Osaka, JP',
    household: 'Apartment, 2 adults',
    lighting: 'Morning window, ~4200 K',
    objects: 'Ceramic bowl, cutting board, ketchup bottle, chopsticks',
    duration: '1:52',
    qa: 0.94,
    sub: [
      { label: 'Trajectory smoothness', v: 0.96 },
      { label: 'Calibration integrity', v: 0.99 },
      { label: 'Scene diversity', v: 0.88 },
      { label: 'Contact richness', v: 0.93 },
    ],
    depthRms: '1.8 mm',
    reproj: '0.5 px',
    sync: '0.4 ms',
    gripper: 'GD-F2 parallel, 85 mm',
    formats: ['LeRobot v2', 'RLDS', 'UMI HDF5', 'RGBD + scan'],
    splat: 'ready',
    note: 'Clean single-arm sweep with two grasp events. Full scene scan passed; Gaussian-splat reconstruction verified against 12 anchor points.',
    path: 'M14 92 C40 18 92 10 118 44 S150 96 186 60',
    s: [14, 92],
    e: [186, 60],
    grip: [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1],
    hue: 205,
  },
  {
    id: 'KC-0432',
    task: 'Counter clearing to compost + sink',
    scene: 'Evening cook-down',
    location: 'Lisbon, PT',
    household: 'Row house, family of 4',
    lighting: 'Warm LED, ~3000 K',
    objects: 'Glass jar, lemon, sponge, coffee tin',
    duration: '2:08',
    qa: 0.91,
    sub: [
      { label: 'Trajectory smoothness', v: 0.93 },
      { label: 'Calibration integrity', v: 0.97 },
      { label: 'Scene diversity', v: 0.9 },
      { label: 'Contact richness', v: 0.86 },
    ],
    depthRms: '2.1 mm',
    reproj: '0.6 px',
    sync: '0.5 ms',
    gripper: 'GD-F2 parallel, 85 mm',
    formats: ['LeRobot v2', 'RLDS', 'UMI HDF5', 'RGBD + scan'],
    splat: 'ready',
    note: 'Includes a deliberate near-miss placement retained for corrective-state value; flagged and passed by the outlier-filter review.',
    path: 'M12 60 C36 96 78 100 104 66 S142 14 188 30',
    s: [12, 60],
    e: [188, 30],
    grip: [1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 1],
    hue: 30,
  },
  {
    id: 'KC-0455',
    task: 'Drawer organizing: cutlery',
    scene: 'Cutlery drawer sort',
    location: 'Toronto, CA',
    household: 'Semi-detached, 1 adult + child',
    lighting: 'Overcast daylight',
    objects: 'Cutlery set, tea towel, measuring spoons',
    duration: '2:31',
    qa: 0.89,
    sub: [
      { label: 'Trajectory smoothness', v: 0.9 },
      { label: 'Calibration integrity', v: 0.98 },
      { label: 'Scene diversity', v: 0.84 },
      { label: 'Contact richness', v: 0.87 },
    ],
    depthRms: '2.4 mm',
    reproj: '0.7 px',
    sync: '0.6 ms',
    gripper: 'GD-F2 parallel, 85 mm',
    formats: ['LeRobot v2', 'UMI HDF5', 'RGBD + scan'],
    splat: 'ready',
    note: 'Occluded placement inside the drawer; depth confidence dips at the cavity but stays above the 0.8 acceptance threshold.',
    path: 'M16 30 C30 78 70 96 100 78 S160 40 188 70',
    s: [16, 30],
    e: [188, 70],
    grip: [1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1],
    hue: 140,
  },
  {
    id: 'KC-0461',
    task: 'Pantry restock: cans and boxes',
    scene: 'Shelf slotting with occlusion',
    location: 'Austin, US',
    household: 'Suburban house, 3 adults',
    lighting: 'Warm overhead LED',
    objects: 'Canned tomatoes, pasta boxes, olive oil',
    duration: '2:44',
    qa: 0.87,
    sub: [
      { label: 'Trajectory smoothness', v: 0.92 },
      { label: 'Calibration integrity', v: 0.96 },
      { label: 'Scene diversity', v: 0.82 },
      { label: 'Contact richness', v: 0.85 },
    ],
    depthRms: '2.6 mm',
    reproj: '0.8 px',
    sync: '0.7 ms',
    gripper: 'GD-F2 parallel, 85 mm',
    formats: ['LeRobot v2', 'RLDS', 'RGBD + scan'],
    splat: 'partial',
    note: 'High-occlusion shelf placement; retained for contact diversity, scored below corpus median on smoothness.',
    path: 'M12 78 C50 20 90 16 120 52 S158 98 188 44',
    s: [12, 78],
    e: [188, 44],
    grip: [1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0],
    hue: 260,
  },
  {
    id: 'KC-0478',
    task: 'Sink dish loading',
    scene: 'Soak-to-rack transfer',
    location: 'Guadalajara, MX',
    household: 'Compact apartment, 2 adults',
    lighting: 'Mixed daylight + window',
    objects: 'Dinner plates, mugs, steel pan',
    duration: '3:02',
    qa: 0.93,
    sub: [
      { label: 'Trajectory smoothness', v: 0.95 },
      { label: 'Calibration integrity', v: 0.98 },
      { label: 'Scene diversity', v: 0.9 },
      { label: 'Contact richness', v: 0.91 },
    ],
    depthRms: '1.9 mm',
    reproj: '0.5 px',
    sync: '0.4 ms',
    gripper: 'GD-F2 parallel, 85 mm',
    formats: ['LeRobot v2', 'RLDS', 'UMI HDF5', 'RGBD + scan'],
    splat: 'ready',
    note: 'Wet-contact clip: specular highlights handled by the polarizer kit; the gripper slip check passed on all four grasps.',
    path: 'M14 48 C44 92 84 96 112 62 S150 18 186 36',
    s: [14, 48],
    e: [186, 36],
    grip: [1, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
    hue: 190,
  },
  {
    id: 'KC-0483',
    task: 'Bimanual counter prep',
    scene: 'Pour-and-hold sequence',
    location: 'Seoul, KR',
    household: 'High-rise apartment, 1 adult',
    lighting: 'Morning window',
    objects: 'Mixing bowl, whisk, flour bag, measuring cup',
    duration: '2:17',
    qa: 0.9,
    sub: [
      { label: 'Trajectory smoothness', v: 0.91 },
      { label: 'Calibration integrity', v: 0.97 },
      { label: 'Scene diversity', v: 0.86 },
      { label: 'Contact richness', v: 0.95 },
    ],
    depthRms: '2.0 mm',
    reproj: '0.6 px',
    sync: '0.5 ms',
    gripper: 'GD-F2 ×2, synced clock',
    formats: ['LeRobot v2', 'UMI HDF5', 'RGBD + scan'],
    splat: 'ready',
    note: 'Bimanual protocol variant: both grippers time-synced to a single clock; the second-arm pose stream is included.',
    path: 'M16 84 C34 40 76 14 108 40 S152 92 188 74',
    s: [16, 84],
    e: [188, 74],
    grip: [1, 0, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 1],
    hue: 350,
  },
  {
    id: 'KC-0490',
    task: 'Fridge-to-counter transfer',
    scene: 'Cold-chain grocery staging',
    location: 'Kraków, PL',
    household: 'Tenement flat, 2 adults',
    lighting: 'Cool interior light',
    objects: 'Milk carton, egg box, yogurt cups',
    duration: '1:47',
    qa: 0.95,
    sub: [
      { label: 'Trajectory smoothness', v: 0.97 },
      { label: 'Calibration integrity', v: 0.99 },
      { label: 'Scene diversity', v: 0.87 },
      { label: 'Contact richness', v: 0.9 },
    ],
    depthRms: '1.7 mm',
    reproj: '0.4 px',
    sync: '0.3 ms',
    gripper: 'GD-F2 parallel, 85 mm',
    formats: ['LeRobot v2', 'RLDS', 'UMI HDF5', 'RGBD + scan'],
    splat: 'ready',
    note: 'Highest calibration score in this batch; used as the reference clip for the QA reviewer training set.',
    path: 'M12 40 C48 12 96 22 118 58 S156 100 188 56',
    s: [12, 40],
    e: [188, 56],
    grip: [1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1],
    hue: 60,
  },
  {
    id: 'KC-0502',
    task: 'Edge case: wet surface and soap',
    scene: 'Slip-risk contact study',
    location: 'Nairobi, KE',
    household: 'Family compound kitchen, 5 adults',
    lighting: 'Diffuse daylight',
    objects: 'Soap bottle, wet plate, dish brush',
    duration: '1:33',
    qa: 0.84,
    sub: [
      { label: 'Trajectory smoothness', v: 0.88 },
      { label: 'Calibration integrity', v: 0.95 },
      { label: 'Scene diversity', v: 0.92 },
      { label: 'Contact richness', v: 0.97 },
    ],
    depthRms: '2.9 mm',
    reproj: '0.9 px',
    sync: '0.8 ms',
    gripper: 'GD-F2 parallel, 85 mm',
    formats: ['LeRobot v2', 'RGBD + scan'],
    splat: 'partial',
    note: 'Deliberately hard scene: soap film, reflections and one slip recovery. Edge-case tier — priced at a premium and retained for real-world grounding.',
    path: 'M14 70 C42 96 88 88 114 54 S148 16 186 42',
    s: [14, 70],
    e: [186, 42],
    grip: [1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1],
    hue: 280,
  },
];
