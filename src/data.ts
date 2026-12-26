export type TaskId = "counter" | "sink" | "drawer" | "pantry";

export interface Task {
  id: TaskId;
  name: string;
  blurb: string;
  seedPrice: number;
  amp: number;
  hoursPerSeed: number;
}

export const TASKS: Task[] = [
  { id: "counter", name: "Counter-clearing", blurb: "Cluttered counters into bins, drawers, dishwasher", seedPrice: 145, amp: 18, hoursPerSeed: 0.09 },
  { id: "sink", name: "Sink loading", blurb: "Rinse, stack, rack — water and heavy contact", seedPrice: 190, amp: 12, hoursPerSeed: 0.11 },
  { id: "drawer", name: "Drawer organizing", blurb: "Open, sort, place, close across furniture", seedPrice: 210, amp: 9, hoursPerSeed: 0.13 },
  { id: "pantry", name: "Pantry restock", blurb: "Facing, rotation, shelf placement", seedPrice: 175, amp: 22, hoursPerSeed: 0.08 },
];

export interface Tier {
  id: string;
  name: string;
  multiplier: number;
  households: number;
  regions: number;
  note: string;
  throughput: number;
  ampBonus: number;
}

export const TIERS: Tier[] = [
  { id: "standard", name: "Standard", multiplier: 1, households: 40, regions: 6, throughput: 70, ampBonus: 1, note: "Protocol minimums: lighting band, decluttered scene, standard object sets" },
  { id: "diverse", name: "Diverse", multiplier: 1.35, households: 120, regions: 18, throughput: 55, ampBonus: 1.15, note: "Varied counters, materials, lighting, and clutter density" },
  { id: "extreme", name: "Edge-case", multiplier: 1.8, households: 260, regions: 34, throughput: 40, ampBonus: 1.3, note: "Rare objects, glass and reflective cookware, low light, crowded scenes" },
];

export interface Format {
  id: string;
  name: string;
  note: string;
  fee: number;
}

export const FORMATS: Format[] = [
  { id: "lerobot", name: "LeRobot v2.1", note: "Episodes, stats, videos — drop-in co-training", fee: 0 },
  { id: "umi", name: "Raw UMI wrist-pose", note: "Trajectory plus gripper state, calibration sidecar", fee: 0 },
  { id: "oxe", name: "Open X-Embodiment", note: "Harmonized action and observation spaces", fee: 1200 },
  { id: "rdt", name: "RDT-1B action spec", note: "Cross-embodiment aligned action chunks", fee: 900 },
  { id: "qwen", name: "Qwen-RM harmonized", note: "Representation, motion, and behavior alignment", fee: 2400 },
];

export interface Demo {
  id: string;
  task: TaskId;
  title: string;
  region: string;
  collector: string;
  durationSec: number;
  quality: number;
  depth: string;
  gripper: string;
  objects: number;
  hue: number;
  spark: number[];
  note: string;
}

export const DEMOS: Demo[] = [
  { id: "GD-2041", task: "counter", title: "Breakfast counter sweep", region: "Lisbon, PT", collector: "M. Alves", durationSec: 96, quality: 94, depth: "RGBD 30 Hz, 0.1–3.2 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 7, hue: 28, spark: [0.18, 0.22, 0.31, 0.29, 0.42, 0.55, 0.51, 0.63, 0.58, 0.71, 0.66, 0.74, 0.69, 0.61], note: "Cereal boxes, mugs, fruit bowl; diffuse morning light." },
  { id: "GD-2044", task: "counter", title: "Toddler aftermath clear-up", region: "Austin, US", collector: "J. Whitfield", durationSec: 128, quality: 88, depth: "RGBD 30 Hz, 0.1–3.0 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 9, hue: 12, spark: [0.3, 0.27, 0.35, 0.48, 0.44, 0.52, 0.6, 0.55, 0.68, 0.62, 0.7, 0.58, 0.5, 0.47], note: "High clutter density, mixed plastic and wood objects." },
  { id: "GD-2052", task: "counter", title: "Reflective cookware clearing", region: "Chennai, IN", collector: "R. Iyer", durationSec: 112, quality: 82, depth: "RGBD 30 Hz, 0.15–2.8 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 5, hue: 210, spark: [0.2, 0.26, 0.24, 0.38, 0.5, 0.47, 0.59, 0.64, 0.6, 0.72, 0.66, 0.61], note: "Steel pots with specular reflections; depth dropout flagged and re-shot once." },
  { id: "GD-2063", task: "sink", title: "Cast iron and glass load", region: "Osaka, JP", collector: "K. Hoshino", durationSec: 154, quality: 91, depth: "RGBD 30 Hz, 0.1–2.6 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 8, hue: 200, spark: [0.15, 0.21, 0.33, 0.4, 0.36, 0.49, 0.57, 0.53, 0.66, 0.61, 0.73, 0.68, 0.64], note: "Mixed-weight grasps; two-finger force ramp recorded in gripper state." },
  { id: "GD-2071", task: "sink", title: "Delicate stemware racking", region: "Lyon, FR", collector: "C. Bertrand", durationSec: 141, quality: 90, depth: "RGBD 30 Hz, 0.1–2.4 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 6, hue: 260, spark: [0.24, 0.3, 0.28, 0.42, 0.39, 0.51, 0.46, 0.58, 0.63, 0.59, 0.7, 0.65], note: "Low-force grasp profile; contact-rich segments marked for amplification." },
  { id: "GD-2082", task: "drawer", title: "Cutlery drawer sort", region: "Kraków, PL", collector: "A. Nowak", durationSec: 133, quality: 86, depth: "RGBD 30 Hz, 0.1–2.2 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 10, hue: 45, spark: [0.32, 0.29, 0.41, 0.37, 0.5, 0.44, 0.56, 0.62, 0.57, 0.69, 0.63, 0.71, 0.66], note: "Thin-object grasps, drawer open/close states in action channel." },
  { id: "GD-2088", task: "drawer", title: "Junk drawer archaeology", region: "Toronto, CA", collector: "S. Okafor", durationSec: 167, quality: 84, depth: "RGBD 30 Hz, 0.1–2.0 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 12, hue: 90, spark: [0.28, 0.35, 0.31, 0.46, 0.52, 0.48, 0.6, 0.55, 0.67, 0.72, 0.64, 0.7, 0.62, 0.58], note: "Extreme clutter, occluded targets; pose tracking held throughout." },
  { id: "GD-2095", task: "pantry", title: "Glass jar facing run", region: "Bogotá, CO", collector: "L. Restrepo", durationSec: 149, quality: 93, depth: "RGBD 30 Hz, 0.1–3.4 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 11, hue: 150, spark: [0.16, 0.24, 0.36, 0.33, 0.45, 0.54, 0.5, 0.62, 0.68, 0.64, 0.75, 0.7, 0.66], note: "Shelf-height variation; labels-forward placement verified per checklist." },
  { id: "GD-2103", task: "pantry", title: "Low-light pantry closet", region: "Nairobi, KE", collector: "P. Mwangi", durationSec: 158, quality: 79, depth: "RGBD 30 Hz, 0.12–2.5 m", gripper: "GD-2 parallel jaw, 85 mm", objects: 8, hue: 320, spark: [0.22, 0.19, 0.3, 0.43, 0.39, 0.51, 0.47, 0.59, 0.65, 0.6, 0.72, 0.67], note: "Below lighting band on two clips — re-shot under protocol before delivery." },
];

export const PIPELINE: { name: string; detail: string; pass: number }[] = [
  { name: "Rig calibration check", detail: "Hand-eye and gripper range verified per collector session", pass: 99.2 },
  { name: "Protocol checklist", detail: "Scene, lighting, and object diversity enforced in-app", pass: 97.8 },
  { name: "Outlier filtering", detail: "Pose jumps, dropped frames, and failed grasps flagged", pass: 96.4 },
  { name: "Clip-level scoring", detail: "Per-seed quality 0–100; anything under 80 is re-shot", pass: 91.5 },
  { name: "Cross-embodiment conversion", detail: "Wrist-pose to target action spaces, metadata attached", pass: 98.7 },
  { name: "Rights and consent ledger", detail: "Per-household license, commercial use, revocable", pass: 100 },
];
