import { useMemo, useState } from "react";
import { DEMOS, FORMATS, PIPELINE, TASKS, TIERS, type Demo, type Task, type TaskId, type Tier } from "./data";
import { Arrow, Check, Close, Logo } from "./icons";

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

const NAV: [string, string][] = [
  ["Configure", "#configure"],
  ["Library", "#library"],
  ["Pipeline", "#pipeline"],
  ["Limits", "#limits"],
];

const STEPS: [string, string][] = [
  ["Ship rigs", "Handheld UMI rigs with calibrated RGBD go to vetted collectors worldwide."],
  ["Enforce protocol", "In-app checklists lock scene, lighting, and object diversity per clip."],
  ["QA and deliver", "Calibration checks, clip scoring, and cross-embodiment conversion."],
];

const overlay: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(16,23,32,0.55)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 20,
  zIndex: 60,
};

function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "7px 0", fontSize: 15 }}>
      <span style={{ color: "#5B6472" }}>{k}</span>
      <span style={{ fontWeight: strong ? 700 : 600, color: strong ? "#171B22" : "#3D4654", textAlign: "right" }}>{v}</span>
    </div>
  );
}

function QualityBar({ q }: { q: number }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#5B6472", marginBottom: 4 }}>
        <span>Clip quality</span>
        <span style={{ fontWeight: 700, color: q >= 80 ? "#0F7A4F" : "#B45309" }}>{q} / 100</span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: "#EDEAE2", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${q}%`, borderRadius: 3, background: q >= 80 ? "#0F7A4F" : "#B45309" }} />
      </div>
    </div>
  );
}

function Thumb({ d }: { d: Demo }) {
  const objs = Array.from({ length: Math.min(d.objects, 6) }, (_, i) => i);
  return (
    <svg viewBox="0 0 240 132" style={{ display: "block", width: "100%" }} role="img" aria-label={`Scene preview for ${d.title}`}>
      <rect width="240" height="132" fill={`hsl(${d.hue} 26% 91%)`} />
      <rect y="88" width="240" height="44" fill={`hsl(${d.hue} 16% 76%)`} />
      <rect y="84" width="240" height="6" fill={`hsl(${d.hue} 14% 66%)`} />
      {objs.map((i) => (
        <circle key={i} cx={26 + i * 38} cy={80 - (i % 3) * 4} r={8 + (i % 3) * 3} fill={`hsl(${(d.hue + i * 14) % 360} 42% 58%)`} />
      ))}
      <rect x="196" y="62" width="18" height="22" rx="4" fill={`hsl(${(d.hue + 40) % 360} 38% 52%)`} />
      <polyline
        points="18,26 52,40 84,34 118,52 150,46 184,62 214,54"
        fill="none"
        stroke="#C2410C"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <circle cx="214" cy="54" r="4" fill="#C2410C" />
    </svg>
  );
}

function TrajChart({ spark }: { spark: number[] }) {
  const w = 320;
  const h = 120;
  const pad = 10;
  const min = Math.min(...spark);
  const max = Math.max(...spark);
  const pts = spark.map((v, i) => [
    pad + (i / (spark.length - 1)) * (w - pad * 2),
    h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2),
  ]);
  const line = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ display: "block", width: "100%" }} role="img" aria-label="Wrist-pose trajectory, normalized">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={pad} x2={w - pad} y1={pad + f * (h - pad * 2)} y2={pad + f * (h - pad * 2)} stroke="#EDEAE2" strokeWidth="1" />
      ))}
      <polyline points={line} fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={2.4} fill="#C2410C" />
      ))}
    </svg>
  );
}

function RigDiagram() {
  return (
    <svg viewBox="0 0 280 210" style={{ display: "block", width: "100%" }} role="img" aria-label="Handheld UMI capture rig schematic">
      <path d="M140 62 L58 188 L222 188 Z" fill="#C2410C" opacity="0.06" />
      <path d="M140 62 L58 188 M140 62 L222 188" fill="none" stroke="#C2410C" strokeDasharray="4 5" strokeWidth="1.5" opacity="0.5" />
      <rect x="112" y="8" width="56" height="32" rx="7" fill="#171B22" />
      <rect x="118" y="14" width="44" height="20" rx="3" fill="#3D4654" />
      <rect x="132" y="40" width="16" height="52" rx="7" fill="#E4E1D8" stroke="#C9C4B7" />
      <path d="M118 92 L118 120 M162 92 L162 120" stroke="#9AA3B0" strokeWidth="4" strokeLinecap="round" />
      <circle cx="140" cy="62" r="7" fill="#C2410C" />
      <rect x="112" y="118" width="56" height="12" rx="4" fill="#171B22" />
      <rect x="116" y="130" width="9" height="34" rx="4" fill="#3D4654" />
      <rect x="155" y="130" width="9" height="34" rx="4" fill="#3D4654" />
      <circle cx="140" cy="151" r="10" fill="#C2410C" opacity="0.85" />
      <line x1="40" y1="188" x2="240" y2="188" stroke="#C9C4B7" strokeWidth="2" />
      {[60, 100, 140, 180, 220].map((x) => (
        <circle key={x} cx={x} cy={198} r="2" fill="#9AA3B0" opacity="0.5" />
      ))}
    </svg>
  );
}

function AmplifyDiagram() {
  return (
    <svg viewBox="0 0 320 150" style={{ display: "block", width: "100%" }} role="img" aria-label="One seed amplified into many trajectories">
      <circle cx="34" cy="70" r="17" fill="#FDEEE3" stroke="#C2410C" strokeWidth="2" />
      <path d="M28 63v6a6 6 0 0 0 12 0v-6" fill="none" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
      <path d="M56 70h34" stroke="#9AA3B0" strokeWidth="2" strokeDasharray="3 4" />
      <rect x="96" y="42" width="106" height="56" rx="12" fill="#171B22" />
      <text x="149" y="66" textAnchor="middle" fill="#E9EBEF" fontSize="11" fontWeight="600">Gaussian-splat</text>
      <text x="149" y="82" textAnchor="middle" fill="#9AA3B0" fontSize="10">world reconstruction</text>
      <path d="M208 70h32" stroke="#9AA3B0" strokeWidth="2" strokeDasharray="3 4" />
      {[42, 70, 98].map((y, i) => (
        <polyline
          key={y}
          points={`250,${y} 268,${y - 12} 286,${y + 4} 306,${y - 8}`}
          fill="none"
          stroke="#C2410C"
          strokeWidth="2"
          opacity={0.95 - i * 0.18}
          strokeLinecap="round"
        />
      ))}
      <text x="34" y="108" textAnchor="middle" fontSize="10" fill="#5B6472">1 seed</text>
      <text x="278" y="128" textAnchor="middle" fontSize="10" fill="#5B6472">N trajectories</text>
    </svg>
  );
}

export default function App() {
  const [task, setTask] = useState<TaskId>("counter");
  const [seeds, setSeeds] = useState(500);
  const [tierId, setTierId] = useState("diverse");
  const [formats, setFormats] = useState<string[]>(["lerobot", "umi"]);
  const [filter, setFilter] = useState<TaskId | "all">("all");
  const [openDemo, setOpenDemo] = useState<Demo | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const t: Task = TASKS.find((x) => x.id === task) as Task;
  const tier: Tier = TIERS.find((x) => x.id === tierId) as Tier;
  const formatFees = FORMATS.filter((f) => formats.includes(f.id)).reduce((s, f) => s + f.fee, 0);
  const price = seeds * t.seedPrice * tier.multiplier + formatFees;
  const days = Math.max(3, Math.ceil(seeds / tier.throughput));
  const hours = seeds * t.hoursPerSeed;
  const amplified = Math.round(seeds * t.amp * tier.ampBonus);

  const visible = useMemo(
    () => (filter === "all" ? DEMOS : DEMOS.filter((d) => d.task === filter)),
    [filter]
  );

  const filters: { id: TaskId | "all"; label: string }[] = [
    { id: "all", label: "All seeds" },
    ...TASKS.map((x) => ({ id: x.id as TaskId | "all", label: x.name })),
  ];

  const toggleFormat = (id: string) =>
    setFormats((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));

  return (
    <div>
      <style>{`
        *{box-sizing:border-box}
        html,body{margin:0}
        body{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;background:#F6F5F1;color:#171B22;font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
        .wrap{max-width:1120px;margin:0 auto;padding-left:20px;padding-right:20px}
        .card{background:#fff;border:1px solid #E4E1D8;border-radius:16px}
        .eyebrow{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#C2410C}
        h1{font-size:clamp(30px,5vw,46px);line-height:1.1;margin:12px 0 16px;letter-spacing:-0.02em}
        h2{font-size:clamp(24px,3.4vw,32px);line-height:1.15;margin:10px 0 12px;letter-spacing:-0.01em}
        h3{font-size:18px;margin:0 0 8px}
        p{margin:0 0 12px}
        .btn{display:inline-flex;align-items:center;gap:8px;border-radius:12px;font-weight:600;font-size:16px;padding:13px 22px;cursor:pointer;border:1px solid transparent;text-decoration:none;font-family:inherit}
        .btnPrimary{background:#C2410C;color:#fff}
        .btnPrimary:hover{background:#A63A08}
        .btnGhost{background:#fff;color:#171B22;border-color:#D8D4C9}
        .btnGhost:hover{border-color:#C2410C;color:#C2410C}
        .chip{display:inline-flex;align-items:center;gap:6px;border:1px solid #E4E1D8;background:#fff;border-radius:999px;padding:6px 12px;font-size:14px;color:#3D4654}
        .chipOn{background:#171B22;color:#fff;border-color:#171B22}
        input[type=range]{width:100%;accent-color:#C2410C}
        .mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}
        .rec{animation:blink 1.4s ease-in-out infinite}
        .heroGrid{display:grid;grid-template-columns:1.08fr .92fr;gap:40px;align-items:center}
        .twoCol{display:grid;grid-template-columns:1.25fr .75fr;gap:28px;align-items:start}
        .configGrid{display:grid;grid-template-columns:1.25fr .75fr;gap:28px;align-items:start}
        @media(max-width:880px){.heroGrid{grid-template-columns:1fr}.twoCol{grid-template-columns:1fr}}
        @media(max-width:600px){.configGrid{grid-template-columns:1fr}.configGrid>aside{position:static}}
        .demoGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px}
        fieldset{border:0;padding:0;margin:0;min-width:0}
        legend{padding:0;font-weight:600;font-size:15px}
      `}</style>

      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: "rgba(246,245,241,0.94)",
          borderBottom: "1px solid #E4E1D8",
        }}
      >
        <div className="wrap" style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 64, flexWrap: "wrap", paddingTop: 8, paddingBottom: 8 }}>
          <Logo />
          <div>
            <div style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.2 }}>GripData Foundry</div>
            <div style={{ fontSize: 13, color: "#5B6472", lineHeight: 1.3 }}>Demonstration data, minted to spec</div>
          </div>
          <nav style={{ marginLeft: "auto", display: "flex", gap: 20, flexWrap: "wrap" }} aria-label="Sections">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} style={{ fontSize: 15, color: "#3D4654", textDecoration: "none" }}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="wrap" style={{ paddingTop: 56, paddingBottom: 40 }}>
        <div className="heroGrid">
          <div>
            <div className="eyebrow">Demonstration data foundry</div>
            <h1>Seed demos from real kitchens, ready to co-train.</h1>
            <p style={{ fontSize: 18, color: "#3D4654", maxWidth: 520 }}>
              GripData Foundry ships curated, RGBD-captured demonstration seeds from diverse households
              worldwide — in cross-embodiment formats your VLA trains on today, and amplifies tomorrow.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
              <a className="btn btnPrimary" href="#configure" data-cta="configure-seed-order">
                Configure a seed order <Arrow />
              </a>
              <a className="btn btnGhost" href="#library">
                Browse the demo library
              </a>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 24 }}>
              <span className="chip">1,240 vetted collectors · 34 regions</span>
              <span className="chip">RGBD + calibration sidecar on every seed</span>
              <span className="chip">LeRobot · OXE · RDT delivery</span>
            </div>
          </div>

          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span className="rec" style={{ width: 9, height: 9, borderRadius: 999, background: "#C2410C", display: "inline-block" }} />
              <span style={{ fontWeight: 700, fontSize: 15 }}>Rig session — live capture</span>
              <span style={{ marginLeft: "auto", fontSize: 13, color: "#5B6472" }}>GD-2 rig · v4 firmware</span>
            </div>
            <RigDiagram />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
              {[
                "Scene diversity: 4 object sets present",
                "Lighting: 480 lux, diffuse — in band",
                "Calibration: hand-eye re-verified this session",
              ].map((line) => (
                <div key={line} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14.5, color: "#3D4654" }}>
                  <span style={{ color: "#0F7A4F", display: "inline-flex" }}><Check /></span>
                  {line}
                </div>
              ))}
            </div>
            <div className="mono" style={{ marginTop: 12, fontSize: 13, color: "#2D343F", background: "#F6F5F1", borderRadius: 10, padding: "8px 10px" }}>
              wrist pose 60 Hz · depth 30 Hz · gripper state 120 Hz
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 16, marginTop: 40 }}>
          {STEPS.map(([title, body], i) => (
            <div key={title} className="card" style={{ padding: 16, display: "flex", gap: 12 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: "#FDEEE3",
                  color: "#C2410C",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 14,
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{title}</div>
                <div style={{ fontSize: 14, color: "#5B6472" }}>{body}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="configure" className="wrap" style={{ paddingTop: 64, paddingBottom: 64 }}>
        <div className="eyebrow">Configure</div>
        <h2>Order seed demos like you order compute</h2>
        <p style={{ maxWidth: 660, color: "#5B6472", fontSize: 16.5 }}>
          Pick a task family, a diversity tier, and your training formats. Every seed ships RGBD, scene
          context, and calibration metadata — co-train it directly EgoMimic-style, then multiply it in your
          WANDA-style engine.
        </p>

        <div className="configGrid" style={{ marginTop: 28 }}>
          <div className="card" style={{ padding: 24 }}>
            <fieldset>
              <legend>Task family</legend>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(215px,1fr))", gap: 10, marginTop: 10 }}>
                {TASKS.map((x) => (
                  <label
                    key={x.id}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      border: `1px solid ${task === x.id ? "#C2410C" : "#E4E1D8"}`,
                      borderRadius: 12,
                      padding: 12,
                      cursor: "pointer",
                      background: task === x.id ? "#FDEEE3" : "#fff",
                    }}
                  >
                    <input
                      type="radio"
                      name="task"
                      checked={task === x.id}
                      onChange={() => setTask(x.id)}
                      style={{ marginTop: 3, accentColor: "#C2410C" }}
                    />
                    <span>
                      <span style={{ display: "block", fontWeight: 600 }}>{x.name}</span>
                      <span style={{ display: "block", fontSize: 13.5, color: "#5B6472" }}>{x.blurb}</span>
                      <span style={{ display: "block", fontSize: 13, color: "#8A5A3B", marginTop: 4 }}>
                        {money(x.seedPrice)} / seed · {x.amp}× typical amplification
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div style={{ marginTop: 26 }}>
              <label htmlFor="seeds" style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, fontSize: 15 }}>
                <span>Seed demonstrations</span>
                <span style={{ color: "#C2410C" }}>{seeds.toLocaleString("en-US")}</span>
              </label>
              <input
                id="seeds"
                type="range"
                min={50}
                max={2000}
                step={25}
                value={seeds}
                onChange={(e) => setSeeds(Number(e.target.value))}
                style={{ marginTop: 10 }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#5B6472" }}>
                <span>50</span>
                <span>2,000</span>
              </div>
            </div>

            <fieldset style={{ marginTop: 22 }}>
              <legend>Scene diversity tier</legend>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(215px,1fr))", gap: 10, marginTop: 10 }}>
                {TIERS.map((x) => (
                  <label
                    key={x.id}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      border: `1px solid ${tierId === x.id ? "#C2410C" : "#E4E1D8"}`,
                      borderRadius: 12,
                      padding: 12,
                      cursor: "pointer",
                      background: tierId === x.id ? "#FDEEE3" : "#fff",
                    }}
                  >
                    <input
                      type="radio"
                      name="tier"
                      checked={tierId === x.id}
                      onChange={() => setTierId(x.id)}
                      style={{ marginTop: 3, accentColor: "#C2410C" }}
                    />
                    <span>
                      <span style={{ display: "block", fontWeight: 600 }}>
                        {x.name} <span style={{ fontWeight: 500, color: "#8A5A3B", fontSize: 13 }}>({x.multiplier}× seed price)</span>
                      </span>
                      <span style={{ display: "block", fontSize: 13.5, color: "#5B6472" }}>{x.note}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset style={{ marginTop: 22 }}>
              <legend>Delivery formats</legend>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(215px,1fr))", gap: 10, marginTop: 10 }}>
                {FORMATS.map((f) => (
                  <label
                    key={f.id}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      border: `1px solid ${formats.includes(f.id) ? "#C2410C" : "#E4E1D8"}`,
                      borderRadius: 12,
                      padding: 12,
                      cursor: "pointer",
                      background: formats.includes(f.id) ? "#FDEEE3" : "#fff",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={formats.includes(f.id)}
                      onChange={() => toggleFormat(f.id)}
                      style={{ marginTop: 3, accentColor: "#C2410C" }}
                    />
                    <span>
                      <span style={{ display: "block", fontWeight: 600 }}>
                        {f.name}{" "}
                        <span style={{ fontWeight: 500, fontSize: 13, color: "#8A5A3B" }}>
                          {f.fee === 0 ? "included" : "+" + money(f.fee)}
                        </span>
                      </span>
                      <span style={{ display: "block", fontSize: 13.5, color: "#5B6472" }}>{f.note}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <aside className="card" style={{ padding: 24, position: "sticky", top: 84 }}>
            <div className="eyebrow" style={{ fontSize: 11 }}>Live quote</div>
            <h3 style={{ fontSize: 20, marginTop: 6 }}>{t.name} — {tier.name} tier</h3>
            <div style={{ borderTop: "1px solid #E4E1D8", margin: "6px 0" }} />
            <Row k="Seed demonstrations" v={seeds.toLocaleString("en-US")} />
            <Row k="Est. raw footage" v={`${hours.toFixed(0)} h`} />
            <Row k="Households / regions" v={`~${tier.households} / ${tier.regions}`} />
            <Row k="Collection window" v={`${days} days`} />
            <Row k="Amplified trajectories (est.)" v={amplified.toLocaleString("en-US")} />
            <div style={{ borderTop: "1px solid #E4E1D8", margin: "8px 0" }} />
            <Row k="Total" v={money(price)} strong />
            <div style={{ fontSize: 13.5, color: "#5B6472", marginTop: 4 }}>
              ≈ {money(price / seeds)} per seed. Priced per seed, not per hour — generalization-gain-per-seed
              is the metric we underwrite.
            </div>
            <button
              className="btn btnPrimary"
              data-cta="request-quote"
              onClick={() => setQuoteOpen(true)}
              style={{ width: "100%", justifyContent: "center", marginTop: 16 }}
            >
              Request this quote <Arrow />
            </button>
          </aside>
        </div>
      </section>

      <section id="library" className="wrap" style={{ paddingBottom: 64 }}>
        <div className="eyebrow">Library</div>
        <h2>Sample seeds from recent batches</h2>
        <p style={{ maxWidth: 640, color: "#5B6472" }}>
          Every delivered seed looks like this: scene, collector, clip-level quality, and the calibration
          metadata your pipeline needs. Open any card for the full record.
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "18px 0 22px" }}>
          {filters.map((f) => (
            <button
              key={f.id}
              className={`chip ${filter === f.id ? "chipOn" : ""}`}
              style={{ cursor: "pointer", fontFamily: "inherit" }}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="demoGrid">
          {visible.map((d) => (
            <button
              key={d.id}
              className="card"
              onClick={() => setOpenDemo(d)}
              style={{
                padding: 0,
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                fontFamily: "inherit",
                color: "inherit",
              }}
            >
              <Thumb d={d} />
              <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{d.title}</div>
                <div style={{ fontSize: 13.5, color: "#5B6472", display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <span>{d.region}</span>
                  <span>{Math.floor(d.durationSec / 60)}m {d.durationSec % 60}s</span>
                  <span>{d.objects} objects</span>
                </div>
                <div style={{ marginTop: "auto" }}>
                  <QualityBar q={d.quality} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section id="pipeline" className="wrap" style={{ paddingBottom: 64 }}>
        <div className="eyebrow">Pipeline</div>
        <h2>Curation is the product</h2>
        <p style={{ maxWidth: 640, color: "#5B6472" }}>
          Heterogeneous household data only helps a foundation model if it is harmonized. The foundry
          industrializes that as a service — calibration, filtering, scoring, conversion, and rights.
        </p>
        <div className="twoCol" style={{ marginTop: 28 }}>
          <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}>
            {PIPELINE.map((s, i) => (
              <div key={s.name} style={{ display: "flex", gap: 14 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: "#FDEEE3",
                    color: "#C2410C",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 14,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                    <span>{s.name}</span>
                    <span style={{ color: "#0F7A4F", fontWeight: 700, fontSize: 13 }}>{s.pass}% pass</span>
                  </div>
                  <div style={{ fontSize: 14, color: "#5B6472" }}>{s.detail}</div>
                  <div style={{ height: 6, borderRadius: 3, background: "#EDEAE2", overflow: "hidden", marginTop: 6 }}>
                    <div style={{ height: "100%", width: `${s.pass}%`, borderRadius: 3, background: "#0F7A4F" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="card" style={{ padding: 24 }}>
            <h3>Every seed is an amplifiable substrate</h3>
            <AmplifyDiagram />
            <p style={{ fontSize: 14.5, color: "#3D4654" }}>
              Rigs capture RGBD and scene context, so each demo reconstructs into a Gaussian-splat world
              your engine can rearrange and expand — WANDA-style, without further human collection. We
              sell the seeds; you run the multiplier.
            </p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
              <span className="chip">9–22× typical amplification</span>
              <span className="chip">Real contact dynamics as grounding</span>
            </div>
          </aside>
        </div>
      </section>

      <section id="limits" className="wrap" style={{ paddingBottom: 72 }}>
        <div className="eyebrow">Honest limits</div>
        <h2>What we don't claim</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16, marginTop: 20 }}>
          {[
            [
              "Not zero-shot to high-precision tasks",
              "Adding egocentric sensing widens the human-to-robot gap. We ship the calibration and hand-eye metadata that bridging needs — not zero-shot promises.",
            ],
            [
              "Marginal utility past 10k hours is untested",
              "Favorable human-data scaling is measured at the hour scale. Pricing per seed means you never buy volume for its own sake.",
            ],
            [
              "If amplification needs only a handful of seeds",
              "Our moat shifts to protocol quality, diversity guarantees, rights and consent management, and curation — and we are built for that world.",
            ],
          ].map(([title, body]) => (
            <div key={title} className="card" style={{ padding: 20 }}>
              <h3>{title}</h3>
              <p style={{ fontSize: 14.5, color: "#5B6472", margin: 0 }}>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ background: "#101720", color: "#E9EBEF" }}>
        <div
          className="wrap"
          style={{ padding: "40px 20px", display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Logo size={26} />
            <div>
              <div style={{ fontWeight: 700 }}>GripData Foundry</div>
              <div style={{ fontSize: 13.5, color: "#B7BEC9" }}>Demonstration data, minted to spec.</div>
            </div>
          </div>
          <div style={{ fontSize: 14, color: "#B7BEC9", maxWidth: 420 }}>
            Built for VLA teams — LeRobot, Open X-Embodiment, and RDT-aligned delivery, with per-household
            rights and consent on every seed.
          </div>
        </div>
      </footer>

      {openDemo && (
        <div onClick={() => setOpenDemo(null)} style={overlay}>
          <div
            className="card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={openDemo.title}
            style={{ maxWidth: 560, width: "100%", padding: 24, maxHeight: "90vh", overflowY: "auto" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
              <div>
                <div className="eyebrow" style={{ fontSize: 11 }}>
                  {openDemo.id} · {TASKS.find((x) => x.id === openDemo.task)?.name}
                </div>
                <h3 style={{ fontSize: 22, margin: "6px 0 0" }}>{openDemo.title}</h3>
              </div>
              <button
                onClick={() => setOpenDemo(null)}
                aria-label="Close demo details"
                style={{ border: 0, background: "#F1EEE7", borderRadius: 10, width: 34, height: 34, cursor: "pointer", color: "#3D4654", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <Close />
              </button>
            </div>

            <div style={{ marginTop: 14 }}>
              <TrajChart spark={openDemo.spark} />
              <div style={{ fontSize: 13, color: "#5B6472", marginTop: 4 }}>
                Wrist-pose trajectory (normalized) — gripper state recorded at 120 Hz
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginTop: 16 }}>
              {[
                ["Region", openDemo.region],
                ["Collector", openDemo.collector],
                ["Duration", `${Math.floor(openDemo.durationSec / 60)}m ${openDemo.durationSec % 60}s`],
                ["Objects", String(openDemo.objects)],
                ["Depth", openDemo.depth],
                ["Gripper", openDemo.gripper],
              ].map(([k, v]) => (
                <div key={k} style={{ background: "#F6F5F1", borderRadius: 10, padding: "8px 10px" }}>
                  <div style={{ fontSize: 12, color: "#5B6472", textTransform: "uppercase", letterSpacing: ".06em" }}>{k}</div>
                  <div style={{ fontSize: 14.5, fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 16 }}>
              <QualityBar q={openDemo.quality} />
            </div>

            <div className="mono" style={{ background: "#F6F5F1", borderRadius: 12, padding: 14, fontSize: 13, marginTop: 16, color: "#2D343F", overflowX: "auto" }}>
              hand_eye: fx=617.2 fy=616.8 cx=318.4 cy=241.9 | depth_range: 0.10–3.20 m | base_frame:
              gripper_tip | sync: hw-timestamped | license: commercial, revocable
            </div>

            <p style={{ fontSize: 14.5, color: "#5B6472", marginTop: 14 }}>{openDemo.note}</p>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
              {FORMATS.slice(0, 3).map((f) => (
                <span key={f.id} className="chip">{f.name}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {quoteOpen && (
        <div onClick={() => setQuoteOpen(false)} style={overlay}>
          <div
            className="card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Quote request"
            style={{ maxWidth: 480, width: "100%", padding: 26 }}
          >
            <div className="eyebrow">Quote request · Q-2841</div>
            <h3 style={{ fontSize: 22, margin: "8px 0 14px" }}>
              {t.name} seeds — {tier.name} tier
            </h3>
            <Row k="Seed demonstrations" v={seeds.toLocaleString("en-US")} />
            <Row k="Est. raw footage" v={`${hours.toFixed(0)} h`} />
            <Row k="Households / regions" v={`~${tier.households} / ${tier.regions}`} />
            <Row k="Collection window" v={`${days} days`} />
            <Row
              k="Delivery formats"
              v={FORMATS.filter((f) => formats.includes(f.id)).map((f) => f.name).join(" · ") || "None selected"}
            />
            <div style={{ borderTop: "1px solid #E4E1D8", margin: "10px 0" }} />
            <Row k="Total" v={money(price)} strong />
            <p style={{ fontSize: 14, color: "#5B6472", marginTop: 12 }}>
              A foundry data engineer will confirm collector allocation and the diversity SLA within one
              business day.
            </p>
            <button className="btn btnPrimary" onClick={() => setQuoteOpen(false)} style={{ width: "100%", justifyContent: "center" }}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
