import { useEffect, useMemo, useState, type ReactNode } from "react";
import { DEMOS, FORMATS, REGIONS, TASK_FAMILIES, type Demo } from "./data";

/* ---------------- design tokens ---------------- */
const C = {
  ink: "#171a21",
  ink2: "#3f4652",
  ink3: "#5c6472",
  line: "#e6e1d5",
  bg: "#f6f4ef",
  brand: "#0e6b5c",
  brandDark: "#0a4f45",
  ember: "#c2410c",
};
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const taskName = (id: string) => TASK_FAMILIES.find((t) => t.id === id)?.name ?? id;

/* ---------------- icons (inline SVG only) ---------------- */
type IP = { size?: number; color?: string };

const IconCheck = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const IconX = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const IconPlus = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const IconArrow = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const IconSpark = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13 2 3 14h7l-1 8 11-13h-7l1-7z" />
  </svg>
);
const IconCamera = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <circle cx="12" cy="12.5" r="3.4" />
  </svg>
);
const IconClip = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 3h6v3H9z" />
    <path d="M15 4h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M9 12h6M9 16h4" />
  </svg>
);
const IconShield = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
const IconBox = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
    <path d="M3 8l9 5 9-5M12 13v8" />
  </svg>
);
const IconGlobe = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3 3.6 3 14.4 0 18-3-3.6-3-14.4 0-18z" />
  </svg>
);
const IconClock = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const IconLayers = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3 3 8l9 5 9-5z" />
    <path d="M3 12l9 5 9-5M3 16l9 5 9-5" />
  </svg>
);
const IconCode = ({ size = 18, color = "currentColor" }: IP) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m8 8-4 4 4 4M16 8l4 4-4 4" />
  </svg>
);

const Logo = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#0e6b5c" />
    <rect x="8" y="8" width="24" height="5" rx="2.5" fill="#ffffff" />
    <rect x="9" y="14" width="5" height="13" rx="2" fill="#ffffff" />
    <rect x="26" y="14" width="5" height="13" rx="2" fill="#ffffff" />
    <rect x="16" y="19" width="8" height="9" rx="2" fill="#f2a33c" />
  </svg>
);

/* ---------------- global styles ---------------- */
const css = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:${C.bg};color:${C.ink};font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:inherit}
.gdf-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.gdf-card{background:#fff;border:1px solid #e6e1d5;border-radius:16px}
.gdf-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1.5px solid transparent;border-radius:12px;padding:13px 22px;font-size:16px;font-weight:600;cursor:pointer;text-decoration:none;font-family:inherit;line-height:1.2;transition:background .15s ease,border-color .15s ease,color .15s ease}
.gdf-btn:active{transform:translateY(1px)}
.gdf-btn-primary{background:#c2410c;color:#fff}
.gdf-btn-primary:hover{background:#a53809}
.gdf-btn-ghost{background:#fff;border-color:#d8d2c4;color:#22262e}
.gdf-btn-ghost:hover{border-color:#0e6b5c;color:#0a4f45}
.gdf-btn-sm{padding:9px 15px;font-size:14.5px;border-radius:10px}
.gdf-chip{border:1.5px solid #d8d2c4;background:#fff;color:#3a414d;border-radius:999px;padding:7px 14px;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit;transition:all .12s ease}
.gdf-chip:hover{border-color:#0e6b5c}
.gdf-chip[aria-pressed="true"]{background:#0e6b5c;border-color:#0e6b5c;color:#fff}
.gdf-nav a{color:#4a5160;text-decoration:none;font-size:15px;font-weight:500}
.gdf-nav a:hover{color:#0a4f45}
.gdf-tag{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#0a4f45;background:#e7f3ef;border:1px solid #bfe0d5;padding:2px 7px;border-radius:6px;white-space:nowrap}
.gdf-linklike{background:none;border:none;padding:0;color:#171a21;font:inherit;font-weight:600;cursor:pointer;text-align:left}
.gdf-linklike:hover{color:#0a4f45;text-decoration:underline}
.gdf-dot{width:100%;height:14px;border-radius:5px;background:#0e6b5c;animation:gdf-pulse 2.6s ease-in-out infinite}
@keyframes gdf-pulse{0%,100%{opacity:.15;transform:scale(.82)}50%{opacity:.95;transform:scale(1)}}
.gdf-2col{display:grid;grid-template-columns:1.08fr .92fr;gap:44px;align-items:center}
.gdf-order-grid{display:grid;grid-template-columns:1.55fr 1fr;gap:28px;align-items:start}
.gdf-sticky{position:sticky;top:86px}
.gdf-grid-auto{display:grid;grid-template-columns:repeat(auto-fill,minmax(252px,1fr));gap:16px}
.gdf-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.gdf-ev{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px}
input[type="range"]{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:999px;background:#e6e1d5;outline:none;cursor:pointer}
input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:20px;height:20px;border-radius:50%;background:#0e6b5c;border:3px solid #fff;box-shadow:0 1px 4px rgba(23,26,33,.35);cursor:pointer}
input[type="range"]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#0e6b5c;border:3px solid #fff;cursor:pointer}
select{font:inherit;font-size:15px;padding:9px 12px;border:1.5px solid #d8d2c4;border-radius:10px;background:#fff;color:#171a21;width:100%}
pre{margin:0;overflow:auto}
@media (max-width:920px){.gdf-2col,.gdf-order-grid{grid-template-columns:1fr}.gdf-sticky{position:static}.gdf-nav{display:none}}
`;

/* ---------------- small shared pieces ---------------- */
function Meter({ value, height = 8 }: { value: number; height?: number }) {
  return (
    <div style={{ height, borderRadius: 999, background: "#e9e4d8", overflow: "hidden" }}>
      <div
        style={{
          width: `${Math.max(2, Math.min(100, value))}%`,
          height: "100%",
          borderRadius: 999,
          background: "linear-gradient(90deg,#0e6b5c,#2f9d84)",
          transition: "width .25s ease",
        }}
      />
    </div>
  );
}

function Badge({ tone, children }: { tone: "teal" | "gray" | "amber"; children: ReactNode }) {
  const tones = {
    teal: { background: "#e7f3ef", color: "#0a4f45", border: "1px solid #bfe0d5" },
    gray: { background: "#f1efe9", color: "#4a5160", border: "1px solid #e0dbcd" },
    amber: { background: "#fdf1e3", color: "#8a4a12", border: "1px solid #f0d5b6" },
  } as const;
  return (
    <span style={{ fontSize: 12, fontWeight: 600, padding: "3px 8px", borderRadius: 999, ...tones[tone] }}>{children}</span>
  );
}

function SectionHead({ eyebrow, title, sub, dark }: { eyebrow: string; title: string; sub?: string; dark?: boolean }) {
  return (
    <div style={{ maxWidth: 730, marginBottom: 34 }}>
      <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: dark ? "#7fd3c0" : C.brandDark }}>
        {eyebrow}
      </div>
      <h2 style={{ fontSize: "clamp(24px,3.4vw,34px)", letterSpacing: "-0.015em", lineHeight: 1.15, margin: "10px 0 0", color: dark ? "#f3f1ec" : C.ink }}>
        {title}
      </h2>
      {sub ? <p style={{ fontSize: 16.5, color: dark ? "#b9c1ca" : C.ink2, margin: "12px 0 0", lineHeight: 1.6 }}>{sub}</p> : null}
    </div>
  );
}

function Field({ label, hint, icon, children }: { label: string; hint?: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <div style={{ marginBottom: 26 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 15.5, fontWeight: 700, marginBottom: 4, color: C.ink }}>
        {icon}
        <span>{label}</span>
      </div>
      {hint ? <div style={{ fontSize: 13.5, color: C.ink3, marginBottom: 10, lineHeight: 1.5 }}>{hint}</div> : null}
      {children}
    </div>
  );
}

function Row({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 14, padding: "7px 0", fontSize: 15 }}>
      <span style={{ color: C.ink3 }}>{k}</span>
      <span style={{ fontWeight: 600, textAlign: "right" }}>{v}</span>
    </div>
  );
}

/* ---------------- header ---------------- */
function Header() {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,.93)", backdropFilter: "blur(8px)", borderBottom: "1px solid #e6e1d5" }}>
      <div className="gdf-wrap" style={{ display: "flex", alignItems: "center", gap: 12, height: 66 }}>
        <Logo />
        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>GripData Foundry</div>
          <div style={{ fontSize: 12.5, color: C.ink3 }}>Seed demos for cross-embodiment VLAs</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 18 }}>
          <nav className="gdf-nav" aria-label="Sections" style={{ display: "flex", gap: 20 }}>
            <a href="#order">Order</a>
            <a href="#library">Library</a>
            <a href="#pipeline">Pipeline</a>
            <a href="#evidence">Evidence</a>
          </nav>
          <a href="#order" className="gdf-btn gdf-btn-primary gdf-btn-sm">Start an order</a>
        </div>
      </div>
    </header>
  );
}

/* ---------------- hero ---------------- */
function AmplifyVisual() {
  return (
    <div className="gdf-card" style={{ padding: 24, boxShadow: "0 16px 40px rgba(23,26,33,.08)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", color: C.brandDark }}>
        <IconSpark size={15} /> One seed, multiplied
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "20px 0 14px", flexWrap: "wrap" }}>
        <div style={{ width: 138, border: "1.5px solid #e6e1d5", borderRadius: 12, padding: 12, background: "#fbfaf7" }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <IconCamera size={15} color={C.brandDark} />
            <span style={{ fontFamily: MONO, fontSize: 11.5, color: C.ink3 }}>GDF-1042</span>
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>1 real demo · RGBD + scene scan</div>
          <div style={{ fontSize: 12, color: C.ink3, marginTop: 4 }}>3.6 min · 30 Hz wrist pose</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <svg width="46" height="24" viewBox="0 0 46 24" aria-hidden="true">
            <path d="M2 12h34" stroke="#0e6b5c" strokeWidth="2" strokeLinecap="round" />
            <path d="M34 5l8 7-8 7" fill="none" stroke="#0e6b5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.ember }}>×24</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6, flex: 1, minWidth: 140 }} aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className="gdf-dot" style={{ animationDelay: `${(i % 6) * 0.14 + Math.floor(i / 6) * 0.07}s` }} />
          ))}
        </div>
      </div>
      <div style={{ fontSize: 14, color: C.ink3, lineHeight: 1.55 }}>
        Segment rearrangement and corrective state expansion turn each seed into ~24 training trajectories — while real contact dynamics and scene diversity stay grounded in the original capture.
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
        <Badge tone="teal">Real seeds: 500</Badge>
        <Badge tone="amber">Amplified: 12,000</Badge>
      </div>
    </div>
  );
}

function Hero() {
  const stats = [
    { v: "12,400+", k: "seed demos minted" },
    { v: "38", k: "countries" },
    { v: "15", k: "embodiment targets" },
    { v: "0.96", k: "median clip score" },
  ];
  return (
    <section style={{ background: "linear-gradient(180deg,#fbfaf7,#f6f4ef)", borderBottom: "1px solid #e9e4d8", padding: "66px 0 58px" }}>
      <div className="gdf-wrap gdf-2col">
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: C.brandDark, display: "flex", alignItems: "center", gap: 8 }}>
            <IconSpark size={15} /> Demonstration-data foundry
          </div>
          <h1 style={{ fontSize: "clamp(30px,4.8vw,46px)", lineHeight: 1.08, letterSpacing: "-0.025em", fontWeight: 800, margin: "14px 0 0", color: C.ink }}>
            Curated seed demos for robot foundation models.
          </h1>
          <p style={{ fontSize: 17, color: C.ink2, maxWidth: 560, margin: "18px 0 0", lineHeight: 1.6 }}>
            Order protocol-enforced, RGBD-captured manipulation demos from diverse real households — delivered in
            cross-embodiment-aligned formats with calibration metadata, ready to co-train and amplify.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
            <a href="#order" className="gdf-btn gdf-btn-primary" data-cta>
              Configure a seed order
            </a>
            <a href="#library" className="gdf-btn gdf-btn-ghost">
              <IconArrow size={17} /> Browse the demo library
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
            {stats.map((s) => (
              <div key={s.k} style={{ background: "#fff", border: "1px solid #e6e1d5", borderRadius: 10, padding: "8px 14px", fontSize: 14, color: C.ink3 }}>
                <strong style={{ fontSize: 16, color: C.ink }}>{s.v}</strong> {s.k}
              </div>
            ))}
          </div>
        </div>
        <AmplifyVisual />
      </div>
    </section>
  );
}

/* ---------------- order builder ---------------- */
function OrderBuilder() {
  const [task, setTask] = useState("counter");
  const [seeds, setSeeds] = useState(500);
  const [regions, setRegions] = useState<string[]>(["na", "weu", "sea"]);
  const [formats, setFormats] = useState<string[]>(["lerobot", "rdt"]);
  const [mult, setMult] = useState(12);
  const [rush, setRush] = useState(false);
  const [sent, setSent] = useState(false);

  const fam = TASK_FAMILIES.find((t) => t.id === task) ?? TASK_FAMILIES[0];
  const regionObjs = REGIONS.filter((r) => regions.includes(r.id));
  const fmtObjs = FORMATS.filter((f) => formats.includes(f.id));

  const toggle = (list: string[], setList: (v: string[]) => void, id: string) =>
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const q = useMemo(() => {
    const rObjs = REGIONS.filter((r) => regions.includes(r.id));
    const fObjs = FORMATS.filter((f) => formats.includes(f.id));
    const avgPremium = rObjs.length ? rObjs.reduce((a, r) => a + r.premium, 0) / rObjs.length : 1;
    const diversity = 1 + 0.05 * Math.max(0, rObjs.length - 1);
    const base = seeds * fam.rate * avgPremium * diversity;
    const perSeedFees = fObjs.reduce((a, f) => a + f.perSeed, 0);
    const setup = fObjs.reduce((a, f) => a + f.setup, 0);
    const ampFee = mult > 1 ? seeds * (mult - 1) * 0.85 : 0;
    const subtotal = base + seeds * perSeedFees + setup + ampFee;
    const total = Math.max(0, Math.round((subtotal * (rush ? 1.25 : 1)) / 100) * 100);
    const hours = (seeds * fam.avgMin) / 60;
    const trajectories = seeds * mult;
    const lead = Math.max(2, Math.round((2.5 + seeds / 350) * (rush ? 0.6 : 1)));
    const regionScore = Math.min(1, rObjs.length / 5);
    const seedScore = Math.min(1, Math.log10(seeds / 50) / Math.log10(40));
    const ampScore = Math.min(1, Math.log10(Math.max(1, mult) * 10) / Math.log10(400));
    const genIndex = Math.round((0.45 * regionScore + 0.3 * seedScore + 0.25 * ampScore) * 100);
    return { total, hours, trajectories, lead, genIndex, perTraj: trajectories ? total / trajectories : 0 };
  }, [seeds, fam, regions, formats, mult, rush]);

  const regionLabel = regionObjs.length
    ? regionObjs.length <= 3
      ? regionObjs.map((r) => r.name).join(", ")
      : `${regionObjs.length} regions`
    : "none selected";

  return (
    <section id="order" style={{ padding: "72px 0" }}>
      <div className="gdf-wrap">
        <SectionHead
          eyebrow="Configure"
          title="Order seed demos like you order compute"
          sub="Pick a task family, a diversity footprint and your training stack. Every seed is a full RGBD capture with a scene scan and calibration metadata — an amplifiable substrate, not just a trajectory."
        />
        <div className="gdf-order-grid">
          <div className="gdf-card" style={{ padding: 26 }}>
            <Field label="Task family" icon={<IconClip size={16} color={C.brandDark} />} hint={fam.blurb}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {TASK_FAMILIES.map((t) => (
                  <button key={t.id} type="button" className="gdf-chip" aria-pressed={t.id === task} onClick={() => setTask(t.id)}>
                    {t.name}
                  </button>
                ))}
              </div>
            </Field>

            <Field
              label="Seed demos"
              icon={<IconLayers size={16} color={C.brandDark} />}
              hint={`${seeds} seeds · ≈ ${q.hours.toFixed(0)} h of raw capture · ${fam.avgMin} min median demo`}
            >
              <input
                id="seeds-range"
                type="range"
                min={100}
                max={2000}
                step={50}
                value={seeds}
                onChange={(e) => setSeeds(Number(e.target.value))}
                aria-label="Number of seed demos"
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.ink3, marginTop: 6 }}>
                <span>100</span>
                <span>2,000</span>
              </div>
            </Field>

            <Field
              label="Scene diversity footprint"
              icon={<IconGlobe size={16} color={C.brandDark} />}
              hint={
                regionObjs.length
                  ? `${regionObjs.length} region${regionObjs.length === 1 ? "" : "s"} selected · ${regionObjs
                      .reduce((a, r) => a + r.households, 0)
                      .toLocaleString()} vetted collector households in pool`
                  : "Select at least one region — the diversity guarantee is the product."
              }
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {REGIONS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="gdf-chip"
                    aria-pressed={regions.includes(r.id)}
                    onClick={() => toggle(regions, setRegions, r.id)}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
              {regions.length === 0 && (
                <p style={{ color: C.ember, fontSize: 13.5, marginTop: 8, marginBottom: 0 }}>No region selected — diversity guarantee disabled.</p>
              )}
            </Field>

            <Field label="Delivery formats" icon={<IconCode size={16} color={C.brandDark} />} hint="Cross-embodiment-aligned action columns plus calibration metadata, per stack">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {FORMATS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className="gdf-chip"
                    aria-pressed={formats.includes(f.id)}
                    onClick={() => toggle(formats, setFormats, f.id)}
                    title={f.note}
                  >
                    {f.name}
                    {f.perSeed ? ` · $${f.perSeed}/seed` : " · included"}
                  </button>
                ))}
              </div>
              {formats.length === 0 && (
                <p style={{ color: C.ember, fontSize: 13.5, marginTop: 8, marginBottom: 0 }}>Pick at least one delivery format.</p>
              )}
            </Field>

            <Field
              label="Synthetic amplification"
              icon={<IconSpark size={16} color={C.brandDark} />}
              hint={`×${mult} → ${q.trajectories.toLocaleString()} training trajectories. WANDA-style engine: segment rearrangement, corrective state expansion, generated worlds. Run it in your tenant or ours.`}
            >
              <input
                id="amp-range"
                type="range"
                min={1}
                max={40}
                step={1}
                value={mult}
                onChange={(e) => setMult(Number(e.target.value))}
                aria-label="Synthetic amplification multiplier"
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.ink3, marginTop: 6 }}>
                <span>×1 · raw seeds only</span>
                <span>×40</span>
              </div>
            </Field>

            <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", fontSize: 15, color: C.ink2 }}>
              <input
                type="checkbox"
                checked={rush}
                onChange={(e) => setRush(e.target.checked)}
                style={{ marginTop: 3, width: 16, height: 16, accentColor: C.brand }}
              />
              <span>
                <strong style={{ color: C.ink }}>Priority queue</strong> — 40% faster lead time, +25% on price
              </span>
            </label>
          </div>

          <div className="gdf-card gdf-sticky" style={{ padding: 24, boxShadow: "0 12px 32px rgba(23,26,33,.08)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", color: C.brandDark }}>Order summary</div>
            <div style={{ fontSize: 19, fontWeight: 700, margin: "8px 0 2px", lineHeight: 1.3 }}>
              {seeds} × {fam.name}
            </div>
            <div style={{ fontSize: 14, color: C.ink3, lineHeight: 1.45 }}>{regionLabel}</div>
            <div style={{ borderTop: `1px solid ${C.line}`, margin: "14px 0" }} />
            <Row k="Capture hours" v={`≈ ${q.hours.toFixed(0)} h raw`} />
            <Row k="Delivery formats" v={fmtObjs.length ? fmtObjs.map((f) => f.name).join(", ") : "none"} />
            <Row k="Amplified trajectories" v={`${q.trajectories.toLocaleString()} (×${mult})`} />
            <Row k="Lead time" v={`${q.lead} weeks${rush ? " · priority" : ""}`} />

            <div style={{ margin: "14px 0 4px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 6 }}>
                <span style={{ color: C.ink3 }}>Generalization proxy</span>
                <span style={{ fontWeight: 700, color: C.brandDark }}>{q.genIndex}/100</span>
              </div>
              <Meter value={q.genIndex} />
              <div style={{ fontSize: 12.5, color: C.ink3, marginTop: 6, lineHeight: 1.45 }}>
                Diversity-weighted estimate from region spread, seed count and amplification — not a benchmark claim.
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
              <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.02em", color: C.ink }}>${q.total.toLocaleString()}</span>
              <span style={{ fontSize: 14, color: C.ink3 }}>≈ ${q.perTraj.toFixed(2)} / trajectory</span>
            </div>

            {sent ? (
              <div style={{ background: "#ecf6f2", border: "1px solid #bfe0d5", borderRadius: 12, padding: 16, marginTop: 16 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 700, color: C.brandDark }}>
                  <IconCheck size={17} color={C.brandDark} /> Request received
                </div>
                <p style={{ margin: "8px 0 0", fontSize: 14.5, color: C.ink2, lineHeight: 1.5 }}>
                  A foundry engineer replies within one business day with a capture plan and a 25-seed sample from the library.
                </p>
              </div>
            ) : (
              <button type="button" className="gdf-btn gdf-btn-primary" style={{ width: "100%", marginTop: 16 }} data-cta onClick={() => setSent(true)}>
                <IconSpark size={17} /> Request this order
              </button>
            )}
            <p style={{ fontSize: 13, color: C.ink3, margin: "12px 0 0", textAlign: "center", lineHeight: 1.45 }}>
              First 25 seeds free · priced per seed, not per hour · volume discounts above 1,000 seeds
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- demo library ---------------- */
function DemoCard({
  d,
  inSample,
  onOpen,
  onToggleSample,
}: {
  d: Demo;
  inSample: boolean;
  onOpen: () => void;
  onToggleSample: () => void;
}) {
  return (
    <article className="gdf-card" style={{ padding: 18, display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontFamily: MONO, fontSize: 12.5, color: C.ink3 }}>{d.id}</span>
        <span className="gdf-tag">{taskName(d.task)}</span>
        <button
          type="button"
          aria-label={inSample ? `Remove ${d.id} from sample request` : `Add ${d.id} to sample request`}
          aria-pressed={inSample}
          onClick={onToggleSample}
          style={{
            marginLeft: "auto",
            width: 30,
            height: 30,
            borderRadius: 8,
            border: "1.5px solid " + (inSample ? C.brand : C.line),
            background: inSample ? C.brand : "#fff",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          {inSample ? <IconCheck size={15} color="#fff" /> : <IconPlus size={15} color={C.brandDark} />}
        </button>
      </div>
      <button type="button" className="gdf-linklike" onClick={onOpen} style={{ fontSize: 16.5, lineHeight: 1.3 }}>
        {d.title}
      </button>
      <div style={{ fontSize: 14, color: C.ink2 }}>{d.location}</div>
      <div style={{ fontSize: 13.5, color: C.ink3, lineHeight: 1.45 }}>{d.household}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <Badge tone="teal">RGBD</Badge>
        {d.splat ? <Badge tone="teal">Splat-ready</Badge> : <Badge tone="gray">No splat</Badge>}
        <Badge tone="gray">{d.durationMin} min</Badge>
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
          <span style={{ color: C.ink3 }}>Clip score</span>
          <span style={{ fontWeight: 700 }}>{d.quality.toFixed(2)}</span>
        </div>
        <Meter value={d.quality * 100} height={7} />
      </div>
      <button type="button" className="gdf-btn gdf-btn-ghost gdf-btn-sm" onClick={onOpen} style={{ marginTop: "auto", width: "100%" }}>
        <IconCode size={15} /> View metadata
      </button>
    </article>
  );
}

function DemoModal({
  d,
  onClose,
  inSample,
  onToggleSample,
}: {
  d: Demo;
  onClose: () => void;
  inSample: boolean;
  onToggleSample: () => void;
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", h);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handEye = ((1 - d.calibration) * 12 + 0.8).toFixed(1);
  const meta = [
    "{",
    `  "demo_id": "${d.id}",`,
    `  "rig": "GDF-UMI/G2 handheld · 240 mm parallel gripper",`,
    `  "wrist_camera": { "model": "RealSense D405", "rgb": [1280, 720, 30], "depth": "aligned" },`,
    `  "trajectory": { "repr": "wrist_pose_eef", "frame": "rig_base", "hz": ${d.hz}, "samples": ${d.samples} },`,
    `  "gripper": { "type": "parallel_jaw", "state_hz": 30, "range_mm": [0, 240] },`,
    `  "calibration": { "hand_eye_rmse_mm": ${handEye}, "sync_skew_us": 180, "checklist": "34/34" },`,
    `  "qa": { "clip_score": ${d.quality}, "outlier_segments_removed": 2, "splat_ready": ${d.splat} },`,
    `  "rights": "${d.consent}"`,
    "}",
  ].join("\n");

  const stats: [string, string][] = [
    ["Duration", `${d.durationMin} min`],
    ["Clip score", d.quality.toFixed(2)],
    ["Calibration", d.calibration.toFixed(2)],
    ["Pose samples", d.samples.toLocaleString()],
  ];

  return (
    <div
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(16,20,24,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={onClose}
    >
      <div
        className="gdf-card"
        role="dialog"
        aria-modal="true"
        aria-label={`${d.id} metadata`}
        style={{ maxWidth: 640, width: "100%", maxHeight: "88vh", overflow: "auto", padding: 24, boxShadow: "0 24px 64px rgba(16,20,24,.35)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: MONO, fontSize: 13, color: C.ink3 }}>{d.id}</span>
          <span className="gdf-tag">{taskName(d.task)}</span>
          <button
            type="button"
            aria-label="Close metadata"
            onClick={onClose}
            style={{
              marginLeft: "auto",
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "1px solid " + C.line,
              background: "#fff",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconX size={17} />
          </button>
        </div>
        <h3 style={{ margin: "12px 0 4px", fontSize: 21, letterSpacing: "-0.01em", lineHeight: 1.25 }}>{d.title}</h3>
        <div style={{ fontSize: 14.5, color: C.ink2, lineHeight: 1.5 }}>
          {d.location} · {d.household}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 10, margin: "16px 0" }}>
          {stats.map(([k, v]) => (
            <div key={k} style={{ background: "#f8f6f1", border: "1px solid #ece7db", borderRadius: 10, padding: "10px 12px" }}>
              <div style={{ fontSize: 12.5, color: C.ink3, fontWeight: 600 }}>{k}</div>
              <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 6 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: C.ink2, marginBottom: 6 }}>Channels</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {d.channels.map((c) => (
              <Badge key={c} tone="gray">
                {c}
              </Badge>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: C.ink2, marginBottom: 6 }}>Objects in scene</div>
          <div style={{ fontSize: 14.5, color: C.ink2, lineHeight: 1.55 }}>{d.objects.join(", ")}</div>
        </div>

        {d.flags.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: C.ink2, marginBottom: 6 }}>QA notes</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {d.flags.map((f) => (
                <Badge key={f} tone="amber">
                  {f}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: C.ink2, marginBottom: 6 }}>Ships as</div>
          <pre style={{ background: "#101820", color: "#d7e3de", borderRadius: 12, padding: 16, fontSize: 12.8, fontFamily: MONO, lineHeight: 1.6 }}>{meta}</pre>
        </div>

        <div style={{ background: "#fdf6ec", border: "1px solid #f0d5b6", borderRadius: 12, padding: 14, fontSize: 14.5, color: "#6b3a10", lineHeight: 1.55, marginTop: 16 }}>
          <strong>Amplifiable substrate.</strong> RGBD and the scene scan ship with every seed — segment rearrangement and
          corrective state expansion can multiply this demo into ~24 training trajectories without further human collection.
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
          <button type="button" className={inSample ? "gdf-btn gdf-btn-ghost" : "gdf-btn gdf-btn-primary"} onClick={onToggleSample}>
            {inSample ? (
              <>
                <IconCheck size={16} /> In sample request
              </>
            ) : (
              <>
                <IconPlus size={16} /> Add to sample request
              </>
            )}
          </button>
          <button type="button" className="gdf-btn gdf-btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function Library() {
  const [libTask, setLibTask] = useState("all");
  const [splatOnly, setSplatOnly] = useState(false);
  const [minQ, setMinQ] = useState(0.9);
  const [sample, setSample] = useState<string[]>([]);
  const [open, setOpen] = useState<Demo | null>(null);
  const [sent, setSent] = useState(false);

  const list = useMemo(
    () => DEMOS.filter((d) => (libTask === "all" || d.task === libTask) && (!splatOnly || d.splat) && d.quality >= minQ),
    [libTask, splatOnly, minQ]
  );

  const toggleSample = (id: string) =>
    setSample((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const labelStyle: React.CSSProperties = { fontSize: 13.5, fontWeight: 700, color: C.ink2, display: "block", marginBottom: 6 };

  return (
    <section id="library" style={{ padding: "72px 0", background: "#f1eee7", borderTop: "1px solid #e9e4d8", borderBottom: "1px solid #e9e4d8" }}>
      <div className="gdf-wrap">
        <SectionHead
          eyebrow="Sample the goods"
          title="Every seed ships with its metadata"
          sub="A live slice of the pool. Filter it, inspect calibration and QA detail, and build a sample request — the same records your training pipeline will read."
        />

        <div className="gdf-card" style={{ padding: 18, display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-end", marginBottom: 20 }}>
          <div style={{ minWidth: 200, flex: "1 1 200px" }}>
            <label htmlFor="lib-task" style={labelStyle}>
              Task family
            </label>
            <select id="lib-task" value={libTask} onChange={(e) => setLibTask(e.target.value)}>
              <option value="all">All families</option>
              {TASK_FAMILIES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <div style={{ minWidth: 200, flex: "1 1 200px" }}>
            <label htmlFor="lib-q" style={labelStyle}>
              Min clip score · {minQ.toFixed(2)}
            </label>
            <input
              id="lib-q"
              type="range"
              min={0.85}
              max={0.99}
              step={0.01}
              value={minQ}
              onChange={(e) => setMinQ(Number(e.target.value))}
            />
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14.5, color: C.ink2, cursor: "pointer", paddingBottom: 10 }}>
            <input
              type="checkbox"
              checked={splatOnly}
              onChange={(e) => setSplatOnly(e.target.checked)}
              style={{ width: 16, height: 16, accentColor: C.brand }}
            />
            Splat-ready only
          </label>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", paddingBottom: 6 }}>
            <span style={{ fontSize: 14, color: C.ink3 }}>
              Sample request: <strong style={{ color: C.ink }}>{sample.length}</strong>
            </span>
            {sent ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 14.5, fontWeight: 700, color: C.brandDark }}>
                <IconCheck size={16} color={C.brandDark} /> Request sent
              </span>
            ) : (
              <button type="button" className="gdf-btn gdf-btn-primary gdf-btn-sm" data-cta onClick={() => setSent(true)}>
                {sample.length ? `Request ${sample.length} seeds` : "Request sample batch"}
              </button>
            )}
          </div>
        </div>

        {sent && (
          <div
            style={{
              background: "#ecf6f2",
              border: "1px solid #bfe0d5",
              borderRadius: 12,
              padding: 14,
              marginBottom: 18,
              display: "flex",
              gap: 10,
              alignItems: "center",
              fontSize: 15,
              color: C.brandDark,
              fontWeight: 600,
              flexWrap: "wrap",
            }}
          >
            <IconCheck size={18} color={C.brandDark} /> Sample request sent — expect a download link and license terms within 24 hours.
          </div>
        )}

        <div className="gdf-grid-auto">
          {list.map((d) => (
            <DemoCard
              key={d.id}
              d={d}
              inSample={sample.includes(d.id)}
              onOpen={() => setOpen(d)}
              onToggleSample={() => toggleSample(d.id)}
            />
          ))}
        </div>

        {list.length === 0 && (
          <div className="gdf-card" style={{ padding: 32, textAlign: "center", color: C.ink3, fontSize: 15.5 }}>
            No demos match these filters — loosen the clip-score floor or clear the splat filter.
          </div>
        )}
      </div>

      {open && (
        <DemoModal
          d={open}
          onClose={() => setOpen(null)}
          inSample={sample.includes(open.id)}
          onToggleSample={() => toggleSample(open.id)}
        />
      )}
    </section>
  );
}

/* ---------------- pipeline ---------------- */
function Pipeline() {
  const [checks, setChecks] = useState<boolean[]>([true, true, false, true, true, false]);
  const items = [
    "Calibration target scanned before session",
    "Gripper zero + full-close recorded",
    "Scene diversity quota met (≥ 12 distinct objects)",
    "Lighting ≥ 300 lux, no direct glare on work surface",
    "Depth alignment verified on rig display",
    "Non-protocol items cleared from workspace",
  ];
  const done = checks.filter(Boolean).length;
  const certified = done === items.length;

  const stepHead = (n: string, title: string, icon: ReactNode) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: "#e7f3ef",
          border: "1px solid #bfe0d5",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.ink3, letterSpacing: ".06em" }}>STEP {n}</div>
        <div style={{ fontSize: 16.5, fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
      </div>
    </div>
  );

  return (
    <section id="pipeline" style={{ padding: "72px 0" }}>
      <div className="gdf-wrap">
        <SectionHead
          eyebrow="The foundry"
          title="From rig to training run"
          sub="Hardware-embedded rigor replaces on-site supervision: calibration lives in the rig and the app, not in a professional operator."
        />
        <div className="gdf-steps">
          <div className="gdf-card" style={{ padding: 20 }}>
            {stepHead("01", "Rig kits ship", <IconCamera size={19} color={C.brandDark} />)}
            <p style={{ fontSize: 14.5, color: C.ink2, margin: "12px 0 0", lineHeight: 1.55 }}>
              GDF-UMI/G2 handheld rigs: standardized frame, 240 mm parallel gripper, factory-calibrated D405 wrist camera.
              Depth and a full scene scan on every demo — the substrate amplification engines need.
            </p>
          </div>

          <div className="gdf-card" style={{ padding: 20 }}>
            {stepHead("02", "Guided capture", <IconClip size={19} color={C.brandDark} />)}
            <p style={{ fontSize: 14.5, color: C.ink2, margin: "12px 0 0", lineHeight: 1.55 }}>
              Paid collectors follow in-app protocol across 16,000+ vetted households. Try the checklist — a demo is blocked
              until every check passes:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 12 }}>
              {items.map((it, i) => (
                <label
                  key={it}
                  style={{
                    display: "flex",
                    gap: 9,
                    alignItems: "center",
                    fontSize: 13.5,
                    color: C.ink2,
                    cursor: "pointer",
                    background: checks[i] ? "#f2faf7" : "#fff",
                    border: "1px solid " + C.line,
                    borderRadius: 8,
                    padding: "7px 9px",
                    lineHeight: 1.35,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checks[i]}
                    onChange={() => setChecks((cs) => cs.map((c, j) => (j === i ? !c : c)))}
                    style={{ accentColor: C.brand, width: 15, height: 15, flexShrink: 0 }}
                  />
                  <span>{it}</span>
                </label>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                <span style={{ color: C.ink3, fontWeight: 600 }}>Protocol compliance</span>
                <span style={{ fontWeight: 700, color: certified ? C.brandDark : "#8a4a12" }}>
                  {done}/{items.length}
                </span>
              </div>
              <div style={{ height: 8, borderRadius: 999, background: "#f0e6d6", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${(done / items.length) * 100}%`,
                    height: "100%",
                    background: certified ? "#0e6b5c" : "#d98a2b",
                    transition: "width .2s ease, background .2s ease",
                  }}
                />
              </div>
              <div style={{ fontSize: 13, marginTop: 7, color: certified ? C.brandDark : "#8a4a12", fontWeight: 600 }}>
                {certified ? "Protocol certified — demo accepted into the pool" : "Demo blocked until every check passes"}
              </div>
            </div>
          </div>

          <div className="gdf-card" style={{ padding: 20 }}>
            {stepHead("03", "QA + curation", <IconShield size={19} color={C.brandDark} />)}
            <p style={{ fontSize: 14.5, color: C.ink2, margin: "12px 0 0", lineHeight: 1.55 }}>
              Calibration verification, outlier filtering, clip-level quality scoring and cross-source harmonization — the
              curation layer that let Qwen-RobotManip absorb multi-source data at scale, industrialized as a service.
            </p>
          </div>

          <div className="gdf-card" style={{ padding: 20 }}>
            {stepHead("04", "Delivery + amplification", <IconBox size={19} color={C.brandDark} />)}
            <p style={{ fontSize: 14.5, color: C.ink2, margin: "12px 0 0", lineHeight: 1.55 }}>
              LeRobot, Open X-Embodiment, RDT-2 and π0-aligned action columns with full calibration and hand-eye metadata.
              Optional WANDA-style amplification runs inside your tenant.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- evidence ---------------- */
function Evidence() {
  const items = [
    {
      stat: "128 vs 74",
      label: "Object-in-Bowl: co-trained vs robot-only",
      body: "EgoMimic: 2h robot + 1h human demos beat 3h robot-only training, and dropping hand data cost 47% of task score. One hour of human demo outperformed one hour of robot data — favorable scaling for exactly the seeds this foundry mints.",
      source: "EgoMimic · 2025",
    },
    {
      stat: "10,000+ h",
      label: "open UMI demos → zero-shot 7B policy",
      body: "RDT-2 assembled ten-thousand-plus hours of embodiment-agnostic UMI demonstrations into a 7B model that generalizes zero-shot to unseen objects, scenes, instructions and platforms. The recipe works — the bottleneck is supply.",
      source: "RDT-2 · 2025",
    },
    {
      stat: "15 platforms",
      label: "human-to-robot trajectory conversion",
      body: "Qwen-RobotManip converted egocentric human demonstrations into robot trajectories across 15 embodiments, trained on open data alone. External human-demo supply is trainable — if curation and alignment are industrialized.",
      source: "Qwen-RobotManip · 2025",
    },
    {
      stat: "×N per seed",
      label: "the counter-thesis, priced in",
      body: "WANDA argues raw human collection is too expensive at scale and multiplies each demo via reconstructed worlds. We agree on volume — so we sell amplifiable seeds (RGBD + scene scans), price on generalization-gain-per-seed, and compete on protocol, diversity, rights and curation.",
      source: "WANDA · 2025",
    },
  ];

  return (
    <section id="evidence" style={{ background: "#12181c", padding: "76px 0" }}>
      <div className="gdf-wrap">
        <SectionHead
          dark
          eyebrow="Why now"
          title="The evidence behind the model"
          sub="Four results from 2025 make curated, external seed demos a buyable input — and one counter-thesis we have priced in rather than ignored."
        />
        <div className="gdf-ev">
          {items.map((e) => (
            <div key={e.stat} style={{ background: "#1a2229", border: "1px solid #2b3540", borderRadius: 16, padding: 20 }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#7fd3c0", letterSpacing: "-0.01em" }}>{e.stat}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#dfe4ea", margin: "4px 0 10px", lineHeight: 1.35 }}>{e.label}</div>
              <p style={{ fontSize: 14.5, color: "#aeb7c2", margin: 0, lineHeight: 1.55 }}>{e.body}</p>
              <div style={{ fontSize: 12.5, color: "#8b95a1", marginTop: 12, fontWeight: 600 }}>{e.source}</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 15, color: "#aeb7c2", maxWidth: 800, marginTop: 28, lineHeight: 1.6 }}>
          Honest limits: embodiment-agnostic does not mean gap-free — HoMMI found egocentric sensing widens the human-to-robot
          gap without policy-side bridging, so we ship the calibration and hand-eye metadata that bridging requires. And
          marginal utility past the 10,000th hour is untested; that is why we sell seeds and diversity, not bulk hours.
        </p>
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */
function Footer() {
  return (
    <footer style={{ background: "#0d1216", padding: "60px 0 32px" }}>
      <div className="gdf-wrap">
        <div
          style={{
            background: "#16202a",
            border: "1px solid #2b3540",
            borderRadius: 16,
            padding: 30,
            display: "flex",
            flexWrap: "wrap",
            gap: 24,
            alignItems: "center",
          }}
        >
          <div style={{ flex: "1 1 300px" }}>
            <h2 style={{ color: "#f3f1ec", fontSize: 24, margin: "0 0 8px", letterSpacing: "-0.01em" }}>Start with 25 free seeds</h2>
            <p style={{ margin: 0, fontSize: 15.5, color: "#aeb7c2", lineHeight: 1.55 }}>
              A sample batch from your task family, with full calibration metadata and license terms — enough to co-train a
              first EgoMimic-style run and measure the gain yourself.
            </p>
          </div>
          <a href="#order" className="gdf-btn gdf-btn-primary" data-cta>
            <IconSpark size={17} /> Request sample batch
          </a>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "center",
            marginTop: 36,
            paddingTop: 20,
            borderTop: "1px solid #232c35",
          }}
        >
          <Logo size={26} />
          <span style={{ fontWeight: 700, color: "#f3f1ec", fontSize: 15 }}>GripData Foundry</span>
          <span style={{ fontSize: 13.5, color: "#8b95a1", lineHeight: 1.5 }}>
            © 2025 · Rigs, protocol, curation — the training-data supply chain for robot foundation models.
          </span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  return (
    <>
      <style>{css}</style>
      <Header />
      <main>
        <Hero />
        <OrderBuilder />
        <Library />
        <Pipeline />
        <Evidence />
      </main>
      <Footer />
    </>
  );
}
