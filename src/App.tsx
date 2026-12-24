import { useMemo, useState } from "react";
import {
  TASK_FAMILIES,
  REGIONS,
  FORMATS,
  SEED_DEMOS,
  sparkPoints,
  fmt,
} from "./data";
import type { SeedDemo } from "./data";
import {
  LogoMark,
  IconCheck,
  IconClock,
  IconGlobe,
  IconCube,
  IconSpark,
  IconLayers,
  IconShield,
  IconArrow,
  IconPin,
  IconPlay,
} from "./icons";

const STYLES = `
:root{
  --ink:#171b22; --slate:#3f4753; --muted:#5c6875;
  --bg:#f6f3ee; --card:#ffffff; --line:#e4ded4;
  --accent:#c2410c; --accent-ink:#7c2d12; --accent-soft:#fdeee4;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:var(--ink);background:var(--bg);font-size:16px;line-height:1.55}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
h1,h2,h3{line-height:1.15;margin:0;letter-spacing:-0.01em}
h1{font-size:clamp(30px,5vw,46px)}
h2{font-size:clamp(23px,3.4vw,30px)}
p{margin:0}
button{font:inherit}

.topbar{position:sticky;top:0;z-index:20;background:rgba(246,243,238,0.94);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.topbar-in{display:flex;align-items:center;gap:22px;flex-wrap:wrap;padding:12px 20px}
.brand{display:flex;align-items:center;gap:11px;min-width:0}
.brand-txt{display:flex;flex-direction:column;min-width:0}
.brand-name{font-weight:700;font-size:17px;white-space:nowrap}
.brand-tag{font-size:12.5px;color:var(--muted);white-space:nowrap}
.nav{display:flex;gap:18px;margin-left:auto}
.nav a{color:var(--slate);text-decoration:none;font-size:14.5px;font-weight:500}
.nav a:hover{color:var(--accent)}

.btn{display:inline-flex;align-items:center;gap:8px;border:none;border-radius:10px;padding:12px 20px;font-weight:600;font-size:15.5px;cursor:pointer;transition:transform .08s ease}
.btn:active{transform:translateY(1px)}
.btn-primary{background:var(--accent);color:#fff}
.btn-ghost{background:#fff;color:var(--ink);border:1px solid var(--line)}
.btn-invert{background:#fff;color:var(--ink)}
.btn-sm{padding:8px 14px;font-size:14px;border-radius:9px}

.hero{padding:60px 0 56px}
.hero-grid{display:grid;grid-template-columns:1.12fr .88fr;gap:36px;align-items:center}
.eyebrow{font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--accent-ink);margin-bottom:14px}
.lede{font-size:17.5px;color:var(--slate);margin-top:16px;max-width:56ch}
.hero-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.stats{display:flex;flex-wrap:wrap;gap:14px 34px;list-style:none;padding:0;margin:32px 0 0}
.stats strong{display:block;font-size:23px;letter-spacing:-.01em}
.stats span{font-size:13.5px;color:var(--muted)}
.hero-rig{padding:20px}
.rig-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.rig-cap{font-size:13px;color:var(--muted);margin-top:10px}

.section{padding:58px 0}
.sec-head{max-width:68ch;margin-bottom:26px}
.sec-head p{color:var(--slate);margin-top:10px;font-size:16.5px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px}
.pad{padding:22px}

.order-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:20px;align-items:start}
.lbl{display:block;font-size:13.5px;font-weight:600;color:var(--slate);margin:0 0 8px}
.hint{font-size:13.5px;color:var(--muted);margin-top:8px}
.select{width:100%;max-width:420px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;font:inherit;font-size:15px;color:var(--ink)}
.ctl{margin-bottom:24px}
input[type=range]{width:100%;accent-color:var(--accent);margin:6px 0 2px}
input[type=checkbox]{accent-color:var(--accent);width:16px;height:16px}
.range-ends{display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font-size:14px;cursor:pointer;color:var(--slate)}
.chip.on{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink);font-weight:600}
.checks{display:flex;flex-direction:column;gap:8px}
.check{display:flex;align-items:center;gap:9px;font-size:15px;color:var(--slate);padding:8px 12px;border:1px solid var(--line);border-radius:10px;cursor:pointer;background:#fff}
.check.on{border-color:var(--accent);background:var(--accent-soft);color:var(--accent-ink);font-weight:600}

.quote h3{font-size:19px;margin-bottom:14px}
.quote-lines{margin:0 0 14px;display:flex;flex-direction:column;gap:9px}
.quote-lines>div{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.quote-lines dt{color:var(--muted);font-size:14.5px}
.quote-lines dd{margin:0;font-weight:600;font-size:15px;text-align:right}
.muted{color:var(--muted);font-weight:400;font-size:13px}
.quote-total{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid var(--line);padding-top:14px;margin-top:4px}
.quote-total span{color:var(--slate);font-size:15px}
.quote-total strong{font-size:26px;letter-spacing:-.01em}
.manifest{margin:16px 0 0;background:#171b22;color:#e9e4da;padding:14px 16px;border-radius:10px;font-size:12.5px;line-height:1.6;overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}

.filters{display:flex;flex-wrap:wrap;gap:26px;align-items:flex-end;margin-bottom:18px;padding:18px 22px}
.filter-item{min-width:200px;flex:1}
.filter-item .lbl{margin-bottom:8px}
.seed-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.seed{overflow:hidden}
.seed-head{display:block;width:100%;text-align:left;background:none;border:none;padding:18px;cursor:pointer;font:inherit;color:inherit}
.seed.open{border-color:var(--accent)}
.seed-top{display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}
.seed-id{font-size:12.5px;font-weight:700;letter-spacing:.05em;color:var(--accent-ink)}
.seed-task{font-size:15.5px;font-weight:600}
.seed-scene{font-size:14px;color:var(--slate);margin-top:6px;overflow-wrap:anywhere}
.seed-meta{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:12px;font-size:13.5px;color:var(--muted)}
.seed-meta span{display:inline-flex;align-items:center;gap:5px}
.seed-meta svg{flex:none;color:var(--accent)}
.qrow{display:flex;align-items:center;gap:10px;margin-top:14px}
.qtrack{flex:1;height:7px;border-radius:99px;background:#eee7dc;overflow:hidden}
.qfill{height:100%;background:var(--accent);border-radius:99px}
.qnum{font-size:13px;font-weight:700;color:var(--accent-ink)}
.qlabel{font-size:12px;color:var(--muted)}
.badges{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.badge{font-size:12px;font-weight:600;color:var(--slate);background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:3px 10px}
.seed-body{border-top:1px solid var(--line);padding:16px 18px 18px;background:#fdfbf8}
.spark{width:100%;height:auto;display:block;background:#fff;border:1px solid var(--line);border-radius:10px}
.mini{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;margin:16px 0}
.mini>div{min-width:0}
.mini dt{font-size:12.5px;color:var(--muted)}
.mini dd{margin:0;font-size:14.5px;font-weight:600;overflow-wrap:anywhere}

.pipe-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.step{padding:20px}
.step-num{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9px;background:var(--accent-soft);color:var(--accent-ink);font-weight:700;font-size:14px;margin-bottom:12px}
.step h3{font-size:16.5px;margin-bottom:8px}
.step p{font-size:14.5px;color:var(--slate)}
.step svg{color:var(--accent);margin-bottom:10px;display:block}

.ev-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
.ev-card{padding:22px}
.ev-card h3{font-size:17px;margin:10px 0 8px}
.ev-card p{font-size:14.5px;color:var(--slate)}
.ev-card svg{color:var(--accent)}
.limits{margin-top:16px;padding:22px;background:#fff;border:1px dashed #cfc6b8;border-radius:16px}
.limits h3{font-size:16px;margin-bottom:8px}
.limits p{font-size:14.5px;color:var(--slate)}

.cta-band{background:var(--ink);color:#fff;padding:52px 0}
.cta-in{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
.cta-in h2{color:#fff}
.cta-in p{color:#c9cfd8;margin-top:8px;max-width:52ch}
.foot{padding:26px 0;border-top:1px solid var(--line)}
.foot p{font-size:13px;color:var(--muted)}

@media (max-width:920px){
  .hero-grid,.order-grid{grid-template-columns:1fr}
  .hero{padding:44px 0}
  .nav{display:none}
  .cta-in{justify-content:flex-start}
}
`;

function RigDiagram() {
  return (
    <svg
      viewBox="0 0 340 300"
      role="img"
      aria-label="Diagram of the handheld UMI capture rig: calibrated RGBD camera, standardized parallel-jaw gripper, handle, and a dashed wrist-pose trajectory toward a bowl"
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <rect x="0" y="0" width="340" height="300" rx="12" fill="#fbf8f4" />
      {/* camera housing */}
      <rect x="128" y="30" width="84" height="52" rx="10" fill="#c2410c" />
      <circle cx="170" cy="56" r="13" fill="#ffffff" />
      <circle cx="170" cy="56" r="6" fill="#171b22" />
      <rect x="210" y="42" width="16" height="9" rx="3" fill="#7c2d12" />
      {/* mount + gripper base */}
      <rect x="158" y="82" width="24" height="18" fill="#9aa3af" />
      <rect x="118" y="100" width="104" height="20" rx="8" fill="#374151" />
      {/* fingers */}
      <rect x="128" y="120" width="12" height="42" rx="5" fill="#4b5563" />
      <rect x="200" y="120" width="12" height="42" rx="5" fill="#4b5563" />
      {/* handle */}
      <rect x="150" y="166" width="40" height="88" rx="16" fill="#171b22" />
      <line x1="158" y1="196" x2="182" y2="196" stroke="#5c6875" strokeWidth="3" strokeLinecap="round" />
      <line x1="158" y1="212" x2="182" y2="212" stroke="#5c6875" strokeWidth="3" strokeLinecap="round" />
      {/* trajectory + target */}
      <path d="M170 126 C 202 150, 242 178, 278 222" stroke="#c2410c" strokeWidth="2" strokeDasharray="6 6" fill="none" />
      <circle cx="285" cy="230" r="7" fill="#c2410c" />
      <path d="M262 244 q23 32 46 0" stroke="#374151" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* labels */}
      <g fontSize="11.5" fill="#3f4753" fontWeight="600">
        <line x1="96" y1="44" x2="126" y2="50" stroke="#c9c2b6" strokeWidth="1" />
        <text x="10" y="47">Calibrated RGBD + IMU</text>
        <line x1="92" y1="112" x2="116" y2="110" stroke="#c9c2b6" strokeWidth="1" />
        <text x="10" y="115">Parallel-jaw gripper (std)</text>
        <line x1="100" y1="206" x2="148" y2="206" stroke="#c9c2b6" strokeWidth="1" />
        <text x="10" y="209">Wrist pose, SE(3) @ 120 Hz</text>
        <text x="196" y="284">World-frame trajectory</text>
      </g>
    </svg>
  );
}

function QualityBar({ q }: { q: number }) {
  return (
    <div className="qrow">
      <span className="qlabel">Clip score</span>
      <div className="qtrack" role="presentation">
        <div className="qfill" style={{ width: q + "%" }} />
      </div>
      <span className="qnum">{q}</span>
    </div>
  );
}

function SeedCard({
  seed,
  open,
  isPinned,
  onToggle,
  onPin,
}: {
  seed: SeedDemo;
  open: boolean;
  isPinned: boolean;
  onToggle: () => void;
  onPin: () => void;
}) {
  const fam = TASK_FAMILIES.find((f) => f.key === seed.task) ?? TASK_FAMILIES[0];
  const reg = REGIONS.find((r) => r.key === seed.region) ?? REGIONS[0];
  return (
    <article className={"card seed" + (open ? " open" : "")}>
      <button className="seed-head" onClick={onToggle} aria-expanded={open}>
        <div className="seed-top">
          <span className="seed-id">{seed.id}</span>
          <span className="seed-task">{fam.name}</span>
        </div>
        <p className="seed-scene">{seed.scene}</p>
        <div className="seed-meta">
          <span><IconGlobe /> {reg.name}</span>
          <span><IconClock /> {seed.durationSec}s</span>
          <span><IconCube /> {seed.objects} objects</span>
        </div>
        <QualityBar q={seed.quality} />
        <div className="badges">
          <span className="badge">RGBD</span>
          <span className="badge">PLY scene scan</span>
          <span className="badge">drift {seed.driftMm} mm</span>
        </div>
      </button>
      {open && (
        <div className="seed-body">
          <span className="lbl">Wrist trajectory (xy, world frame)</span>
          <svg
            viewBox="0 0 300 64"
            className="spark"
            role="img"
            aria-label={"Wrist-pose trajectory plot for " + seed.id}
          >
            <line x1="0" y1="58" x2="300" y2="58" stroke="#e4ded4" strokeWidth="1" />
            <polyline
              fill="none"
              stroke="#c2410c"
              strokeWidth="2"
              strokeLinejoin="round"
              points={sparkPoints(seed.id, 300, 64)}
            />
          </svg>
          <dl className="mini">
            <div><dt>Contact segments</dt><dd>{seed.segments}</dd></div>
            <div><dt>Horizon</dt><dd>{seed.horizon}</dd></div>
            <div><dt>Gripper</dt><dd>{seed.gripper}</dd></div>
            <div><dt>Collector</dt><dd>{seed.collector}</dd></div>
          </dl>
          <button
            className={"btn btn-sm " + (isPinned ? "btn-ghost" : "btn-primary")}
            onClick={onPin}
          >
            <IconPin /> {isPinned ? "Unpin from order" : "Pin to order profile"}
          </button>
        </div>
      )}
    </article>
  );
}

const PIPELINE = [
  {
    icon: <IconCube size={20} />,
    title: "Rig kits ship",
    text: "Pre-calibrated handheld UMI rigs with RGBD + IMU. Calibration rigor is embedded in hardware and app — not in on-site supervision.",
  },
  {
    icon: <IconPlay size={20} />,
    title: "Guided capture",
    text: "In-app task scripts lock recording until scene, lighting, and object-diversity checklists pass. Paid collectors follow protocol, not intuition.",
  },
  {
    icon: <IconShield size={20} />,
    title: "QA & curation",
    text: "Calibration checks, outlier filtering, and clip-level scoring. Only seeds scoring 80+ enter your order, with consent and rights registry attached.",
  },
  {
    icon: <IconLayers size={20} />,
    title: "Cross-embodiment delivery",
    text: "Wrist-pose trajectories plus gripper state in your training format, with hand-eye and calibration metadata for policy-side embodiment bridging.",
  },
];

const EVIDENCE = [
  {
    icon: <IconSpark size={20} />,
    title: "Human demos are the marginal hour",
    text: "EgoMimic: 2h robot + 1h human demos scored 128 vs 74 for 3h robot-only, and removing hand data dropped task score by 47%. One hour of hand-rig data currently outbuys one hour of robot data.",
  },
  {
    icon: <IconCheck size={20} />,
    title: "The recipe is proven end-to-end",
    text: "RDT2: 10,000+ hours of embodiment-agnostic UMI demonstrations trained a 7B model that zero-shot generalizes to unseen objects, scenes, instructions, and platforms.",
  },
  {
    icon: <IconLayers size={20} />,
    title: "Synthesis still needs seeds",
    text: "WANDA multiplies each demo via Gaussian-splat world reconstruction — but amplification engines need real scene diversity, contact dynamics, and edge cases as grounding. We sell the substrate, not just hours.",
  },
];

export default function App() {
  const [task, setTask] = useState("counter");
  const [seeds, setSeeds] = useState(500);
  const [regionKeys, setRegionKeys] = useState<string[]>(["na", "weu", "sea", "sa"]);
  const [formatKeys, setFormatKeys] = useState<string[]>(["lerobot", "rdt"]);
  const [amp, setAmp] = useState(10);
  const [filterTask, setFilterTask] = useState("all");
  const [minQ, setMinQ] = useState(80);
  const [openId, setOpenId] = useState<string | null>("SEED-2214");
  const [pinned, setPinned] = useState<string[]>([]);
  const [showManifest, setShowManifest] = useState(false);

  const family = TASK_FAMILIES.find((f) => f.key === task) ?? TASK_FAMILIES[0];

  const quote = useMemo(() => {
    const gross = seeds * family.unitPrice;
    const discount = seeds >= 1000 ? 0.2 : seeds >= 500 ? 0.12 : 0;
    const total = Math.round(gross * (1 - discount));
    const regions = Math.max(1, regionKeys.length);
    const weeks = Math.max(2, Math.ceil(seeds / (family.weeklyPerRegion * regions)) + 1);
    const diversity = Math.min(98, 34 + regions * 8);
    const rawHours = (seeds * family.avgSec) / 3600;
    const trajectories = Math.round(seeds * amp * (family.contactFactor / 5));
    return { gross, discount, total, weeks, diversity, rawHours, trajectories, regions };
  }, [seeds, family, regionKeys, amp]);

  const visible = SEED_DEMOS.filter(
    (s) => (filterTask === "all" || s.task === filterTask) && s.quality >= minQ
  );

  const goOrder = () => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  const goSeeds = () => document.getElementById("seeds")?.scrollIntoView({ behavior: "smooth" });

  const toggleRegion = (k: string) =>
    setRegionKeys((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  const toggleFormat = (k: string) =>
    setFormatKeys((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  const togglePin = (id: string) =>
    setPinned((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const formatNames = FORMATS.filter((f) => formatKeys.includes(f.key)).map((f) => f.name);

  return (
    <div>
      <style>{STYLES}</style>

      <header className="topbar">
        <div className="wrap topbar-in">
          <div className="brand">
            <LogoMark size={36} />
            <div className="brand-txt">
              <span className="brand-name">GripData Foundry</span>
              <span className="brand-tag">Seed demos for robot foundation models</span>
            </div>
          </div>
          <nav className="nav" aria-label="Sections">
            <a href="#order">Order builder</a>
            <a href="#seeds">Seed library</a>
            <a href="#pipeline">Pipeline</a>
            <a href="#evidence">Evidence</a>
          </nav>
          <button className="btn btn-primary btn-sm" data-cta onClick={goOrder}>
            Start an order
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Training-data supply chain · UMI rigs · RGBD seeds</p>
            <h1>Robot demo data, ordered like compute.</h1>
            <p className="lede">
              GripData Foundry delivers curated, RGBD-captured seed demonstrations from standardized
              handheld UMI rigs in real households worldwide — cross-embodiment-aligned with full
              calibration metadata, so your VLA co-trains on day one and amplifies every seed
              synthetically.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary" data-cta onClick={goOrder}>
                Build your data order <IconArrow size={17} />
              </button>
              <button className="btn btn-ghost" onClick={goSeeds}>
                Inspect live seeds
              </button>
            </div>
            <ul className="stats">
              <li><strong>12,400</strong><span>seed demos minted</span></li>
              <li><strong>38</strong><span>countries collecting</span></li>
              <li><strong>15</strong><span>target embodiments</span></li>
              <li><strong>91</strong><span>median clip score</span></li>
            </ul>
          </div>
          <div className="card hero-rig">
            <RigDiagram />
            <div className="rig-chips">
              <span className="badge">RGBD @ 30 fps</span>
              <span className="badge">SE(3) wrist pose @ 120 Hz</span>
              <span className="badge">Splat-ready scans</span>
            </div>
            <p className="rig-cap">
              Rig kit GDF-02 — pre-calibrated, embodiment-agnostic. Depth and scene scans ship with
              every demo, so each seed is an amplifiable substrate.
            </p>
          </div>
        </div>
      </section>

      <section id="order" className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2>Build your seed order</h2>
            <p>
              Priced per seed and by task contact-richness — not raw hours. Every seed ships with
              RGBD, a scene scan, and calibration metadata your amplification engine can rebuild
              worlds from.
            </p>
          </div>
          <div className="order-grid">
            <div className="card pad">
              <div className="ctl">
                <label className="lbl" htmlFor="task">Task family</label>
                <select
                  id="task"
                  className="select"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                >
                  {TASK_FAMILIES.map((f) => (
                    <option key={f.key} value={f.key}>
                      {f.name} — ${f.unitPrice}/seed
                    </option>
                  ))}
                </select>
                <p className="hint">{family.blurb}</p>
              </div>

              <div className="ctl">
                <label className="lbl" htmlFor="seeds">
                  Seed count: <strong>{fmt(seeds)}</strong>
                </label>
                <input
                  id="seeds"
                  type="range"
                  min={50}
                  max={2000}
                  step={50}
                  value={seeds}
                  onChange={(e) => setSeeds(Number(e.target.value))}
                />
                <div className="range-ends"><span>50</span><span>2,000</span></div>
              </div>

              <div className="ctl">
                <span className="lbl">Collection regions — {regionKeys.length} selected</span>
                <div className="chips">
                  {REGIONS.map((r) => {
                    const on = regionKeys.includes(r.key);
                    return (
                      <button
                        key={r.key}
                        type="button"
                        className={"chip" + (on ? " on" : "")}
                        aria-pressed={on}
                        onClick={() => toggleRegion(r.key)}
                      >
                        {r.name}
                      </button>
                    );
                  })}
                </div>
                <p className="hint">More regions raise the diversity index and shorten delivery.</p>
              </div>

              <div className="ctl">
                <span className="lbl">Delivery formats</span>
                <div className="checks">
                  {FORMATS.map((f) => {
                    const on = formatKeys.includes(f.key);
                    return (
                      <label key={f.key} className={"check" + (on ? " on" : "")}>
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggleFormat(f.key)}
                        />
                        {f.name}
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="ctl" style={{ marginBottom: 0 }}>
                <label className="lbl" htmlFor="amp">
                  Synthetic amplification: <strong>{amp}×</strong> per seed
                </label>
                <input
                  id="amp"
                  type="range"
                  min={1}
                  max={40}
                  value={amp}
                  onChange={(e) => setAmp(Number(e.target.value))}
                />
                <div className="range-ends"><span>1×</span><span>40×</span></div>
                <p className="hint">
                  WANDA-style engines multiply each seed via Gaussian-splat world reconstruction —
                  we ship the RGBD + scan substrate they need to do it.
                </p>
              </div>
            </div>

            <div className="card pad quote">
              <h3>Order summary</h3>
              <dl className="quote-lines">
                <div><dt>Seeds</dt><dd>{fmt(seeds)}</dd></div>
                <div><dt>Raw seed hours</dt><dd>{fmt(Math.round(quote.rawHours))} h</dd></div>
                <div><dt>Regions</dt><dd>{quote.regions}</dd></div>
                <div><dt>Diversity index</dt><dd>{quote.diversity}/100</dd></div>
                <div><dt>Est. delivery</dt><dd>{quote.weeks} weeks</dd></div>
                <div>
                  <dt>Amplified trajectories</dt>
                  <dd>
                    {fmt(quote.trajectories)} <span className="muted">at {amp}×</span>
                  </dd>
                </div>
                <div>
                  <dt>Formats</dt>
                  <dd>{formatNames.length ? formatNames.join(", ") : "none selected"}</dd>
                </div>
              </dl>
              <div className="quote-total">
                <span>Total (one-off)</span>
                <strong>${fmt(quote.total)}</strong>
              </div>
              {quote.discount > 0 && (
                <p className="hint">
                  Volume discount {Math.round(quote.discount * 100)}% applied · ${family.unitPrice}
                  /seed base
                </p>
              )}
              <p className="hint">
                Pinned reference seeds: <strong>{pinned.length}</strong> — QA matches new captures to
                your pinned profiles.
              </p>
              <div className="hero-cta" style={{ marginTop: 18 }}>
                <button className="btn btn-primary" data-cta onClick={() => setShowManifest((v) => !v)}>
                  Request this order
                </button>
                <button className="btn btn-ghost" onClick={() => setShowManifest((v) => !v)}>
                  {showManifest ? "Hide" : "Preview"} manifest
                </button>
              </div>
              {showManifest && (
                <pre className="manifest">
{`order_GDF-2481/
├─ seeds/SEED-2214/
│   ├─ rgb_wrist.mp4        1920×1080 · 30 fps
│   ├─ depth_wrist/         16-bit aligned frames
│   ├─ wrist_pose.csv       SE(3) @ 120 Hz, world frame
│   ├─ gripper_state.csv    width (m) @ 120 Hz
│   ├─ calibration.json     intrinsics · hand-eye · IMU sync
│   └─ scene_scan.ply       splat-ready RGBD mesh
├─ index.parquet            LeRobot v2.1 episodes
└─ curation_report.pdf      clip scores · outliers · consent registry`}
                </pre>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="seeds" className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2>Live seed library</h2>
            <p>
              Every clip is a protocol-verified capture from a real household. Filter, inspect, and
              pin the profiles you want your order matched to.
            </p>
          </div>
          <div className="filters card">
            <div className="filter-item" style={{ maxWidth: 280 }}>
              <label className="lbl" htmlFor="ftask">Task</label>
              <select
                id="ftask"
                className="select"
                style={{ maxWidth: "none" }}
                value={filterTask}
                onChange={(e) => setFilterTask(e.target.value)}
              >
                <option value="all">All task families</option>
                {TASK_FAMILIES.map((f) => (
                  <option key={f.key} value={f.key}>{f.name}</option>
                ))}
              </select>
            </div>
            <div className="filter-item">
              <label className="lbl" htmlFor="fq">
                Minimum clip score: <strong>{minQ}</strong>
              </label>
              <input
                id="fq"
                type="range"
                min={70}
                max={100}
                value={minQ}
                onChange={(e) => setMinQ(Number(e.target.value))}
              />
            </div>
            <div className="filter-item" style={{ maxWidth: 200 }}>
              <span className="lbl">Showing</span>
              <strong style={{ fontSize: 18 }}>
                {visible.length} of {SEED_DEMOS.length}
              </strong>
            </div>
          </div>
          <div className="seed-grid">
            {visible.map((s) => (
              <SeedCard
                key={s.id}
                seed={s}
                open={openId === s.id}
                isPinned={pinned.includes(s.id)}
                onToggle={() => setOpenId(openId === s.id ? null : s.id)}
                onPin={() => togglePin(s.id)}
              />
            ))}
            {visible.length === 0 && (
              <p className="hint" style={{ fontSize: 15 }}>
                No seeds match this filter — lower the clip score or pick another task family.
              </p>
            )}
          </div>
        </div>
      </section>

      <section id="pipeline" className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2>From rig kit to training run</h2>
            <p>Four stages, industrialized as one service — the curation layer most teams build in-house, delivered as a supply chain.</p>
          </div>
          <div className="pipe-grid">
            {PIPELINE.map((step, i) => (
              <div key={step.title} className="card step">
                <span className="step-num">{i + 1}</span>
                {step.icon}
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="evidence" className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2>Why this data, why now</h2>
            <p>Three results from the literature frame the bet — and one honest list of what we do not claim.</p>
          </div>
          <div className="ev-grid">
            {EVIDENCE.map((e) => (
              <div key={e.title} className="card ev-card">
                {e.icon}
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            ))}
          </div>
          <div className="limits">
            <h3>What we do not claim</h3>
            <p>
              Zero-shot transfer to high-precision, high-torque, or whole-body tasks — HoMMI shows
              the human-to-robot embodiment gap widens there, so we ship the calibration and
              hand-eye metadata bridging requires instead of promising it away. That the 10,001st
              hour of UMI data still beats the 10,000th is untested. And crowd-held calibration
              standards at scale remain an open engineering problem — which is why contracts are
              priced per seed with generalization-gain SLAs, not per hour.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-in">
          <div>
            <h2>Start with a 50-seed pilot</h2>
            <p>Two-week turnaround, one region, full metadata. Measure generalization gain per seed before committing to volume.</p>
          </div>
          <button className="btn btn-invert" data-cta onClick={goOrder}>
            Book a pilot <IconArrow size={17} />
          </button>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap">
          <p>
            GripData Foundry — interactive prototype. Findings cited from EgoMimic, RDT2, WANDA,
            HoMMI, EgoDex, Twist2, and Qwen-RobotManip. All seed records shown are illustrative mock
            data.
          </p>
        </div>
      </footer>
    </div>
  );
}
