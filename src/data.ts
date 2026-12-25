export type Seed = {
  id: string;
  task: string;
  scene: string;
  region: string;
  collector: string;
  durationSec: number;
  qa: number;
  residualMm: number;
  lighting: string;
  objects: string[];
};

export const TASK_FAMILIES: string[] = [
  "Kitchen counter clearing",
  "Sink-to-dishwasher loading",
  "Drawer organize & stow",
  "Table bussing",
  "Pantry restock",
  "Laundry fold & stage",
];

export const REGIONS: string[] = [
  "North America",
  "LATAM",
  "Europe",
  "East Asia",
  "South & Southeast Asia",
  "MENA & Africa",
];

export const FORMATS = [
  { id: "umi", label: "Cross-embodiment UMI v2 — wrist-pose + gripper state" },
  { id: "lerobot", label: "LeRobot v2.1 episodes" },
  { id: "openx", label: "OpenX-style episode shards" },
  { id: "custom", label: "Custom schema (spec with onboarding)" },
];

export const TIERS = [
  {
    id: "standard",
    label: "Standard curation",
    perSeed: 145,
    mult: 8,
    blurb: "On-device calibration checks, outlier filtering, clip-level QA scoring, format harmonization.",
  },
  {
    id: "pro",
    label: "Pro — amplification-ready",
    perSeed: 215,
    mult: 14,
    blurb: "Adds aligned-RGBD QA, Gaussian-splat scene scans, and curation across representation, motion, and behavior.",
  },
];

export const SEEDS: Seed[] = [
  {
    id: "kcc-osaka-0417",
    task: "Kitchen counter clearing",
    scene: "Osaka studio apartment — morning",
    region: "East Asia",
    collector: "collector_jp_118",
    durationSec: 38,
    qa: 96,
    residualMm: 1.8,
    lighting: "Natural + overhead",
    objects: ["ceramic plate", "rice-cooker lid", "chopstick rest"],
  },
  {
    id: "kcc-austin-0231",
    task: "Kitchen counter clearing",
    scene: "Austin suburban kitchen — evening",
    region: "North America",
    collector: "collector_us_042",
    durationSec: 41,
    qa: 94,
    residualMm: 2.1,
    lighting: "Warm overhead",
    objects: ["mug", "cutting board", "sponge"],
  },
  {
    id: "kcc-lisbon-0092",
    task: "Kitchen counter clearing",
    scene: "Lisbon family kitchen — afternoon",
    region: "Europe",
    collector: "collector_pt_007",
    durationSec: 44,
    qa: 91,
    residualMm: 2.6,
    lighting: "Natural",
    objects: ["glass jar", "olive dish", "tea towel"],
  },
  {
    id: "kcc-bogota-0107",
    task: "Kitchen counter clearing",
    scene: "Bogotá apartment — midday",
    region: "LATAM",
    collector: "collector_co_019",
    durationSec: 47,
    qa: 88,
    residualMm: 3.0,
    lighting: "Natural",
    objects: ["arepa pan", "plastic container", "wooden spoon"],
  },
  {
    id: "kcc-jakarta-0189",
    task: "Kitchen counter clearing",
    scene: "Jakarta household — morning",
    region: "South & Southeast Asia",
    collector: "collector_id_053",
    durationSec: 43,
    qa: 90,
    residualMm: 2.8,
    lighting: "Overhead fluorescent",
    objects: ["bowl", "kettle", "banana-leaf wrap"],
  },
  {
    id: "sdw-tokyo-0058",
    task: "Sink-to-dishwasher loading",
    scene: "Tokyo high-rise kitchen — night",
    region: "East Asia",
    collector: "collector_jp_201",
    durationSec: 52,
    qa: 93,
    residualMm: 2.2,
    lighting: "Overhead LED",
    objects: ["dinner plate", "soup bowl", "chopsticks"],
  },
  {
    id: "sdw-nairobi-0014",
    task: "Sink-to-dishwasher loading",
    scene: "Nairobi townhouse — evening",
    region: "MENA & Africa",
    collector: "collector_ke_011",
    durationSec: 55,
    qa: 90,
    residualMm: 2.9,
    lighting: "Mixed warm",
    objects: ["serving spoon", "tumbler", "saucepan lid"],
  },
  {
    id: "drw-toronto-0075",
    task: "Drawer organize & stow",
    scene: "Toronto condo — morning",
    region: "North America",
    collector: "collector_ca_028",
    durationSec: 63,
    qa: 92,
    residualMm: 2.4,
    lighting: "Natural",
    objects: ["utensil set", "cling wrap", "measuring cups"],
  },
  {
    id: "drw-mumbai-0033",
    task: "Drawer organize & stow",
    scene: "Mumbai family flat — afternoon",
    region: "South & Southeast Asia",
    collector: "collector_in_064",
    durationSec: 58,
    qa: 86,
    residualMm: 3.2,
    lighting: "Natural + tungsten",
    objects: ["spice tin", "grater", "small ladle"],
  },
  {
    id: "tbl-cairo-0026",
    task: "Table bussing",
    scene: "Cairo café counter — evening",
    region: "MENA & Africa",
    collector: "collector_eg_005",
    durationSec: 49,
    qa: 89,
    residualMm: 2.7,
    lighting: "Warm pendant",
    objects: ["teapot", "glass cup", "saucer"],
  },
  {
    id: "pan-atlanta-0066",
    task: "Pantry restock",
    scene: "Atlanta suburban pantry — weekend",
    region: "North America",
    collector: "collector_us_077",
    durationSec: 71,
    qa: 91,
    residualMm: 2.3,
    lighting: "Cool overhead",
    objects: ["cereal box", "canned goods", "pasta bag"],
  },
  {
    id: "ldy-lyon-0021",
    task: "Laundry fold & stage",
    scene: "Lyon apartment — afternoon",
    region: "Europe",
    collector: "collector_fr_031",
    durationSec: 84,
    qa: 92,
    residualMm: 2.5,
    lighting: "Natural",
    objects: ["t-shirt", "bath towel", "pillowcase"],
  },
];
