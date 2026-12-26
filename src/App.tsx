import React, { useMemo, useState } from "react";

/* ---------------- palette ---------------- */

const C = {
  bg: "#F6F3EE",
  card: "#FFFFFF",
  ink: "#1B2430",
  body: "#3D4756",
  muted: "#5B6675",
  line: "#E4DFD5",
  accent: "#B4470E",
  teal: "#0E6E66",
  dark: "#16202B",
  darkText: "#E7EDF4",
  darkMuted: "#A9B7C6",
};

const fmt = new Intl.NumberFormat("en-US");
const money = (n: number) => "$" + fmt.format(Math.round(n));

/* ---------------- inline svg icons ---------------- */

type IProps = { size?: number; color?: string };

const svg = (size: number, color: string, children: React.ReactNode, label?: string) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    role={label ? "img" : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
  >
    {children}
  </svg>
);

const IconLogo = ({ size = 26, color = "#B4470E" }: IProps) =>
  svg(
    size,
    color,
    <>
      <path d="M4 7h16" />
      <path d="M7 7v5a5 5 0 0 0 10 0V7" />
      <path d="M6 4v3M18 4v3" />
      <path d="M12 17v4" />
      <circle cx="12" cy="21" r="0.6" fill={color} />
    </>,
    "GripData Foundry gripper mark"
  );

const IconCheck = ({ size = 16, color = "#0E6E66" }: IProps) =>
  svg(size, color, <path d="M4 12.5l5 5L20 6.5" />);

const IconRig = ({ size = 20, color = C.ink }: IProps) =>
  svg(
    size,
    color,
    <>
      <rect x="7" y="3" width="10" height="5" rx="1.5" />
      <path d="M9 8v3M15 8v3" />
      <path d="M6.5 11h11" />
      <path d="M8 14l1.5 3M16 14l-1.5 3" />
      <path d="M9.5 17h5l-2.5 4z" />
    </>
  );

const IconApp = ({ size = 20, color = C.ink }: IProps) =>
  svg(
    size,
    color,
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10 5.5h4" />
      <path d="M9 10h6M9 13.5h6M9 17h3.5" />
    </>
  );

const IconShield = ({ size = 20, color = C.ink }: IProps) =>
  svg(
    size,
    color,
    <>
      <path d="M12 3l7 2.5v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V5.5z" />
      <path d="M9 12l2 2 4-4.5" />
    </>
  );

const IconDepth = ({ size = 16, color = C.muted }: IProps) =>
  svg(
    size,
    color,
    <>
      <path d="M5 12a7 7 0 0 1 14 0" />
      <path d="M8 12a4 4 0 0 1 8 0" />
      <circle cx="12" cy="12" r="1.2" fill={color} />
    </>
  );

const IconGlobe = ({ size = 16, color = C.muted }: IProps) =>
  svg(
    size,
    color,
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.6 2.4 4 5.4 4 8.5s-1.4 6.1-4 8.5c-2.6-2.4-4-5.4-4-8.5s1.4-6.1 4-8.5z" />
    </>
  );

const IconClock = ({ size = 16, color = C.muted }: IProps) =>
  svg(size, color, (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ));

const IconSpark = ({ size = 16, color = C.accent }: IProps) =>
  svg(
    size,
    color,
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </>
  );

const IconArrow = ({ size = 16, color = "#FFFFFF" }: IProps) =>
  svg(size, color, <path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" />);

/* ---------------- mock domain data ---------------- */

type Task = { id: string; name: string; base: number; blurb: string };

const TASKS: Task[] = [
  { id: "counter", name: "Kitchen counter-clearing", base: 190, blurb: "Cluttered counters sorted into bins, sink, and shelves." },
  { id: "sink", name: "Sink-to-dishwasher loading", base: 215, blurb: "Scrape, rack, and load mixed dishware with heavy occlusion." },
  { id: "drawer", name: "Drawer & cabinet organizing", base: 175, blurb: "Open, sort, place, close — varied interiors and jams." },
  { id: "bimanual", name: "Bimanual meal prep", base: 265, blurb: "Two-handed holding, cutting, and transferring." },
  { id: "mobile", name: "Mobile whole-home tidy", base: 330, blurb: "Long-horizon, multi-room pick-and-place with scene scans." },
];

const REGIONS = [
  { id: "na", name: "North America" },
  { id: "eu", name: "Europe" },
  { id: "latam", name: "Latin America" },
  { id: "sa", name: "South Asia" },
  { id: "ea", name: "East Asia" },
  { id: "ssa", name: "Sub-Saharan Africa" },
  { id: "mena", name: "MENA" },
];

type Format = { id: string; name: string; fee: number; note: string };

const FORMATS: Format[] = [
  { id: "lerobot", name: "LeRobot v2.1", fee: 0, note: "Included" },
  { id: "oxe", name: "Open X-Embodiment", fee: 9, note: "RT-1 style schema" },
  { id: "rdt", name: "RDT-2 UMI spec", fee: 7, note: "Wrist-pose + gripper state" },
  { id: "hdf5", name: "Raw HDF5 + calibration JSON", fee: 14, note: "Hand-eye extrinsics, depth maps" },
  { id: "splat", name: "Gaussian-splat world reconstructions", fee: 48, note: "Amplification-ready substrate" },
];

type Seed = {
  id: string;
  title: string;
  city: string;
  country: string;
  region: string;
  dur: string;
  objects: number;
  quality: number;
  drift: string;
  splat: boolean;
  note: string;
};

const SEEDS: Seed[] = [
  { id: "GD-2417", title: "Counter sweep — breakfast clutter", city: "Lisbon", country: "Portugal", region: "Europe", dur: "4m 12s", objects: 11, quality: 94, drift: "0.4 mm", splat: true, note: "Ceramic, cardboard, fruit peel; hard morning light." },
  { id: "GD-1988", title: "Counter sweep — after-school snacks", city: "Austin", country: "United States", region: "North America", dur: "3m 48s", objects: 9, quality: 91, drift: "0.6 mm", splat: true, note: "Mixed plastics, foil pouches, sticky residue." },
  { id: "GD-3102", title: "Sink load — mixed dishware", city: "Osaka", country: "Japan", region: "East Asia", dur: "5m 30s", objects: 14, quality: 96, drift: "0.3 mm", splat: true, note: "Deep occlusion stacking; chopsticks and lacquerware." },
  { id: "GD-2755", title: "Drawer organize — cutlery", city: "Nairobi", country: "Kenya", region: "Sub-Saharan Africa", dur: "3m 05s", objects: 18, quality: 89, drift: "0.8 mm", splat: false, note: "Stuck drawer edge case captured twice." },
  { id: "GD-2201", title: "Counter sweep — spice shelf", city: "Chennai", country: "India", region: "South Asia", dur: "4m 44s", objects: 16, quality: 92, drift: "0.5 mm", splat: true, note: "Small-object grasps, reflective lids, label variety." },
  { id: "GD-3540", title: "Bimanual prep — sandwich station", city: "Bogotá", country: "Colombia", region: "Latin America", dur: "6m 18s", objects: 12, quality: 90, drift: "0.7 mm", splat: true, note: "One hand stabilizes bread while the other spreads." },
  { id: "GD-2890", title: "Counter sweep — holiday leftovers", city: "Naples", country: "Italy", region: "Europe", dur: "5m 02s", objects: 13, quality: 93, drift: "0.4 mm", splat: true, note: "Greasy contact dynamics; transparent containers." },
  { id: "GD-3311", title: "Mobile tidy — living room circuit", city: "Seoul", country: "South Korea", region: "East Asia", dur: "8m 40s", objects: 21, quality: 88, drift: "1.1 mm", splat: true, note: "Long-horizon, three rooms, scene scan included." },
];

const HERO_ATTACH: { a: string; b: string }[] = [
  { a: "Wrist-pose trajectory @ 50 Hz", b: "embodiment-agnostic action space" },
  { a: "Gripper state @ 50 Hz", b: "binary + continuous aperture" },
  { a: "RGBD 1280×720 @ 30 Hz", b: "depth aligned to 0.5 mm" },
  { a: "Hand-eye extrinsics + IMU", b: "per-clip calibration JSON" },
  { a: "Scene scan (optional)", b: "Gaussian-splat world for amplification" },
  { a: "Consent & rights record", b: "collector-signed, transferable license" },
];

/* ---------------- small components ---------------- */

const Chip = ({
  on,
  children,
  onClick,
}: {
  on: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={on}
    style={{
      padding: "7px 13px",
      borderRadius: 999,
      cursor: "pointer",
      fontSize: 14,
      fontWeight: 500,
      border: "1.5px solid",
      transition: "all .15s",
      background: on ? C.ink : "#FFFFFF",
      color: on ? "#FFFFFF" : C.body,
      borderColor: on ? C.ink : C.line,
    }}
  >
    {children}
  </button>
);

const Stat = ({ v, l }: { v: string; l: string }) => (
  <div style={{ flex: "1 1 150px", padding: "14px 10px", textAlign: "center" }}>
    <div style={{ fontSize: 24, fontWeight: 700, color: C.ink }}>{v}</div>
    <div style={{ fontSize: 13.5, color: C.muted, marginTop: 2 }}>{l}</div>
  </div>
);

const Meta = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 14, color: C.body }}>
    <span style={{ display: "inline-flex" }}>{icon}</span>
    <span>{text}</span>
  </div>
);

const CardLabel = ({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) => (
  <label
    htmlFor={htmlFor}
    style={{
      fontSize: 13,
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.07em",
      color: C.body,
      display: "block",
      marginBottom: 10,
    }}
  >
    {children}
  </label>
);

/* ---------------- main app ---------------- */

export default function App() {
  const [task, setTask] = useState("counter");
  const [hours, setHours] = useState(500);
  const [regions, setRegions] = useState<string[]>(["na", "eu", "sa"]);
  const [formats, setFormats] = useState<string[]>(["lerobot", "rdt", "splat"]);
  const [amp, setAmp] = useState(12);
  const [selected, setSelected] = useState<Seed>(SEEDS[0]);
  const [ordered, setOrdered] = useState(false);

  const toggle = (list: string[], set: (v: string[]) => void, id: string) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const quote = useMemo(() => {
    const t = TASKS.find((x) => x.id === task) ?? TASKS[0];
    const rc = Math.max(1, regions.length);
    const regionMult = 1 + 0.06 * (rc - 1);
    const fee = FORMATS.filter((f) => formats.includes(f.id)).reduce((s, f) => s + f.fee, 0);
    const perHour = (t.base + fee) * regionMult;
    const price = perHour * hours;
    const demos = Math.round(hours * 38);
    const weeks = Math.ceil(hours / 140) + 3 + (rc > 3 ? 2 : 0);
    const eff = demos * amp;
    const diversity = Math.min(100, Math.round((rc / 5) * 70 + Math.min(30, hours / 18)));
    const genIndex = Math.min(97, Math.round(diversity * 0.62 + Math.min(38, 14 + amp * 0.9)));
    return { t, rc, perHour, price, demos, weeks, eff, diversity, genIndex };
  }, [task, hours, regions, formats, amp]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div
      style={{
        background: C.bg,
        color: C.ink,
        fontFamily: "'Inter', -apple-system, 'Segoe UI', Roboto, sans-serif",
        margin: 0,
      }}
    >
      <style>{`*{box-sizing:border-box} body{margin:0}
        input[type=range]{accent-color:${C.accent}}
        .seedcard{transition:border-color .15s}
        .seedcard:hover{border-color:${C.accent}}`}</style>

      {/* header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(246,243,238,0.94)",
          backdropFilter: "blur(6px)",
          borderBottom: `1px solid ${C.line}`,
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            padding: "12px 20px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <IconLogo size={28} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.01em" }}>GripData Foundry</div>
              <div style={{ fontSize: 12.5, color: C.muted }}>Seed demonstrations for cross-embodiment VLAs</div>
            </div>
          </div>
          <nav style={{ marginLeft: "auto", display: "flex", gap: 20, flexWrap: "wrap", fontSize: 14.5 }}>
            <button type="button" onClick={() => scrollTo("how")} style={{ background: "none", border: "none", color: C.body, cursor: "pointer", fontSize: 14.5, padding: 4 }}>
              How it works
            </button>
            <button type="button" onClick={() => scrollTo("order")} style={{ background: "none", border: "none", color: C.body, cursor: "pointer", fontSize: 14.5, padding: 4 }}>
              Order builder
            </button>
            <button type="button" onClick={() => scrollTo("seeds")} style={{ background: "none", border: "none", color: C.body, cursor: "pointer", fontSize: 14.5, padding: 4 }}>
              Sample seeds
            </button>
          </nav>
        </div>
      </header>

      {/* hero */}
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "64px 20px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, alignItems: "center" }}>
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                fontSize: 13,
                fontWeight: 600,
                color: C.teal,
                background: "#E3EFED",
                padding: "5px 12px",
                borderRadius: 999,
                marginBottom: 18,
              }}
            >
              <IconSpark size={14} color={C.teal} /> Robot-free collection on standardized UMI rigs
            </div>
            <h1 style={{ fontSize: "clamp(30px, 5vw, 46px)", lineHeight: 1.1, margin: "0 0 16px", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Real-world seed demos, minted for your VLA.
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: C.body, margin: "0 0 26px", maxWidth: 560 }}>
              Order curated, RGBD-captured demonstration seeds — like kitchen counter-clearing across diverse global households — delivered in cross-embodiment-aligned formats with full calibration metadata, ready for EgoMimic-style co-training and WANDA-style amplification.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                type="button"
                data-cta="build-seed-order"
                onClick={() => scrollTo("order")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: C.accent,
                  color: "#fff",
                  border: "none",
                  borderRadius: 12,
                  padding: "14px 22px",
                  fontSize: 16,
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 6px 18px rgba(180,71,14,0.28)",
                }}
              >
                Build your seed order <IconArrow />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("seeds")}
                style={{ background: "#fff", color: C.ink, border: `1.5px solid ${C.line}`, borderRadius: 12, padding: "14px 22px", fontSize: 16, fontWeight: 600, cursor: "pointer" }}
              >
                Browse sample seeds
              </button>
            </div>
          </div>
          <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 20, padding: 22, boxShadow: "0 12px 32px rgba(27,36,48,0.08)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.body, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
              One seed, everything attached
            </div>
            {HERO_ATTACH.map((row) => (
              <div key={row.a} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "9px 0", borderBottom: `1px solid ${C.line}` }}>
                <span style={{ marginTop: 2 }}>
                  <IconCheck />
                </span>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{row.a}</div>
                  <div style={{ fontSize: 13.5, color: C.muted }}>{row.b}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", background: C.card, border: `1px solid ${C.line}`, borderRadius: 16, marginTop: 44, overflow: "hidden" }}>
          <Stat v="10,400+" l="seed-hours minted" />
          <Stat v="42" l="countries collecting" />
          <Stat v="15" l="output formats" />
          <Stat v="96.4%" l="calibration pass rate" />
        </div>
      </section>

      {/* how it works */}
      <section id="how" style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 20px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px" }}>The foundry, in three pieces</h2>
        <p style={{ color: C.body, fontSize: 16, margin: "0 0 26px", maxWidth: 640 }}>
          Rig kits, a protocol-enforcing capture app, and an industrial QA pipeline — sold as one product.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
          {[
            {
              icon: <IconRig />,
              h: "Standardized UMI rigs",
              p: "Handheld gripper rigs with a calibrated RGBD camera and IMU. Every demo records wrist-pose trajectories plus gripper state — no robot, no teleop, no embodiment lock-in.",
            },
            {
              icon: <IconApp />,
              h: "Guided capture app",
              p: "Paid collectors worldwide follow in-app checklists. Scene, lighting, and object diversity are enforced before a clip counts toward your order.",
            },
            {
              icon: <IconShield />,
              h: "QA & delivery pipeline",
              p: "Calibration checks, outlier filtering, and clip-level quality scoring. Delivered in LeRobot, OXE, or RDT-2 UMI spec with hand-eye extrinsics attached.",
            },
          ].map((c) => (
            <div key={c.h} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 18, padding: 22 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: "#F1EBE2", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                {c.icon}
              </div>
              <h3 style={{ fontSize: 18, margin: "0 0 8px" }}>{c.h}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: C.body, margin: 0 }}>{c.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* order builder */}
      <section id="order" style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 20px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px" }}>Configure your seed batch</h2>
        <p style={{ color: C.body, fontSize: 16, margin: "0 0 26px", maxWidth: 640 }}>
          You buy seeds, not hours of raw footage. Every seed ships as an amplifiable substrate — RGBD plus scene scans — so your synthetic engine multiplies it.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* task family */}
            <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 18, padding: 20 }}>
              <CardLabel>Task family</CardLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {TASKS.map((t) => (
                  <Chip key={t.id} on={task === t.id} onClick={() => setTask(t.id)}>
                    {t.name}
                  </Chip>
                ))}
              </div>
              <p style={{ fontSize: 14.5, color: C.muted, margin: "12px 0 0" }}>{quote.t.blurb}</p>
            </div>

            {/* seed hours */}
            <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 18, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                <label htmlFor="hours" style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: C.body }}>
                  Seed hours
                </label>
                <span style={{ fontSize: 20, fontWeight: 700 }}>{fmt.format(hours)} h</span>
              </div>
              <input
                id="hours"
                type="range"
                min={20}
                max={1000}
                step={10}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                style={{ width: "100%", height: 26, cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: C.muted, marginTop: 4 }}>
                <span>20 h pilot</span>
                <span>1,000 h program</span>
              </div>
            </div>

            {/* regions */}
            <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 18, padding: 20 }}>
              <CardLabel>Scene diversity — regions</CardLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {REGIONS.map((r) => (
                  <Chip key={r.id} on={regions.includes(r.id)} onClick={() => toggle(regions, setRegions, r.id)}>
                    {r.name}
                  </Chip>
                ))}
              </div>
              <p style={{ fontSize: 14.5, color: C.muted, margin: "12px 0 0" }}>
                Real homes, real clutter, real contact dynamics — the grounding synthetic worlds still need.
              </p>
            </div>

            {/* formats */}
            <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 18, padding: 20 }}>
              <CardLabel>Delivery formats</CardLabel>
              {FORMATS.map((f) => {
                const on = formats.includes(f.id);
                return (
                  <button
                    type="button"
                    key={f.id}
                    onClick={() => toggle(formats, setFormats, f.id)}
                    aria-pressed={on}
                    style={{
                      display: "flex",
                      width: "100%",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 4px",
                      background: "none",
                      border: "none",
                      borderBottom: `1px solid ${C.line}`,
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 6,
                        border: `2px solid ${on ? C.accent : C.line}`,
                        background: on ? C.accent : "transparent",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {on && <IconCheck size={12} color="#FFFFFF" />}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 600, color: C.ink, flex: 1 }}>{f.name}</span>
                    <span style={{ fontSize: 13.5, color: C.muted }}>{f.fee === 0 ? "Included" : "+$" + f.fee + "/h"}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* quote panel */}
          <div style={{ background: C.dark, color: C.darkText, borderRadius: 20, padding: 24, position: "sticky", top: 84 }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: C.darkMuted, marginBottom: 16 }}>
              Live estimate
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700 }}>{fmt.format(quote.demos)}</div>
                <div style={{ fontSize: 13, color: C.darkMuted }}>seed demos</div>
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700 }}>{money(quote.price)}</div>
                <div style={{ fontSize: 13, color: C.darkMuted }}>≈ {money(quote.perHour)}/seed-hour</div>
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700 }}>{quote.weeks} wk</div>
                <div style={{ fontSize: 13, color: C.darkMuted }}>to first delivery</div>
              </div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700 }}>{quote.rc} regions</div>
                <div style={{ fontSize: 13, color: C.darkMuted }}>diversity index {quote.diversity}/100</div>
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: 16, marginBottom: 16 }}>
              <label htmlFor="amp" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8, width: "100%" }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>Your amplification factor</span>
                <span style={{ fontSize: 18, fontWeight: 700, color: "#F5B08A" }}>{amp}×</span>
              </label>
              <input
                id="amp"
                type="range"
                min={1}
                max={30}
                value={amp}
                onChange={(e) => setAmp(Number(e.target.value))}
                style={{ width: "100%", height: 24, cursor: "pointer" }}
              />
              <div style={{ fontSize: 13.5, color: C.darkMuted, marginTop: 6 }}>
                {fmt.format(quote.demos)} real seeds → <strong style={{ color: C.darkText }}>{fmt.format(quote.eff)}</strong> effective training trajectories after WANDA-style multiplication on your side.
              </div>
              <div style={{ marginTop: 12, background: "rgba(255,255,255,0.07)", borderRadius: 10, padding: "10px 12px", fontSize: 13.5, color: C.darkMuted }}>
                Projected generalization index: <strong style={{ color: C.darkText }}>{quote.genIndex}/100</strong> — our internal heuristic blending scene diversity, seed count, and amplification coverage.
              </div>
            </div>

            <button
              type="button"
              data-cta="request-seed-batch"
              onClick={() => setOrdered(true)}
              style={{ width: "100%", background: C.accent, color: "#fff", border: "none", borderRadius: 12, padding: "14px 18px", fontSize: 16, fontWeight: 600, cursor: "pointer" }}
            >
              {ordered ? "Seed request received — we'll scope in 48h" : "Request this seed batch"}
            </button>
            <p style={{ fontSize: 13, color: C.darkMuted, marginTop: 12, lineHeight: 1.5 }}>
              We price per seed and stand behind protocol quality, diversity guarantees, and rights management — not raw hours. 20-hour pilots available.
            </p>
          </div>
        </div>
      </section>

      {/* sample seeds */}
      <section id="seeds" style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 20px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px" }}>Sample seed browser</h2>
        <p style={{ color: C.body, fontSize: 16, margin: "0 0 26px", maxWidth: 640 }}>
          A slice of a recent counter-clearing batch. Select a clip to inspect what ships with it.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, alignItems: "start" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 10 }}>
            {SEEDS.map((s) => {
              const on = selected.id === s.id;
              return (
                <button
                  type="button"
                  key={s.id}
                  onClick={() => setSelected(s)}
                  aria-pressed={on}
                  className="seedcard"
                  style={{ textAlign: "left", background: C.card, border: `1.5px solid ${on ? C.accent : C.line}`, borderRadius: 14, padding: 13, cursor: "pointer" }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, color: on ? C.accent : C.muted, marginBottom: 4 }}>{s.id}</div>
                  <div style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.35, marginBottom: 6 }}>{s.title}</div>
                  <div style={{ fontSize: 12.5, color: C.muted }}>
                    {s.city}, {s.country}
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 8, fontSize: 12, color: C.muted, flexWrap: "wrap", alignItems: "center" }}>
                    <span>{s.dur}</span>
                    <span>·</span>
                    <span>{s.objects} objects</span>
                    <span>·</span>
                    <span style={{ fontWeight: 700, color: s.quality >= 90 ? C.teal : C.accent }}>Q{s.quality}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 18, padding: 22, position: "sticky", top: 84 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: C.accent }}>{selected.id}</div>
                <h3 style={{ fontSize: 19, margin: "4px 0 0" }}>{selected.title}</h3>
              </div>
              <div style={{ background: "#E3EFED", color: C.teal, fontWeight: 700, fontSize: 13, padding: "5px 11px", borderRadius: 999 }}>
                QA score {selected.quality}/100
              </div>
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", margin: "14px 0" }}>
              <Meta icon={<IconGlobe />} text={`${selected.city}, ${selected.country}`} />
              <Meta icon={<IconClock />} text={selected.dur} />
              <Meta icon={<IconDepth />} text={`${selected.objects} objects`} />
            </div>
            <p style={{ fontSize: 14.5, color: C.body, lineHeight: 1.6, margin: "0 0 16px", background: C.bg, padding: 12, borderRadius: 10 }}>{selected.note}</p>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: C.body, margin: "0 0 8px" }}>
              Ships with
            </div>
            <div style={{ display: "grid", gap: 7 }}>
              {[
                "Wrist-pose trajectory @ 50 Hz (embodiment-agnostic)",
                "Gripper state @ 50 Hz + continuous aperture",
                "RGBD 1280×720 @ 30 Hz, depth aligned",
                `Hand-eye extrinsics — drift ${selected.drift} over clip`,
                selected.splat ? "Gaussian-splat scene reconstruction (amplification-ready)" : "Scene scan pending — flagged for re-capture",
                "Collector consent + transferable license record",
              ].map((m) => (
                <div key={m} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 14.5, color: C.body }}>
                  <span style={{ marginTop: 3 }}>
                    <IconCheck size={14} />
                  </span>
                  <span>{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* evidence + honesty */}
      <section style={{ background: C.dark, color: C.darkText, padding: "56px 20px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 8px" }}>Why teams believe in seeds</h2>
          <p style={{ color: C.darkMuted, fontSize: 16, margin: "0 0 28px", maxWidth: 640 }}>
            The evidence base we build on — and the limits we won't paper over.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 32 }}>
            {[
              {
                n: "128 vs 74",
                t: "EgoMimic: 2h robot + 1h human demos beat 3h robot-only on Object-in-Bowl. One hour of hand data was worth more than one hour of robot data.",
              },
              {
                n: "−47%",
                t: "Same study: removing human hand data dropped task score by nearly half. Human demos carry the signal.",
              },
              {
                n: "10,000+ h",
                t: "RDT-2 assembled an open UMI-style corpus and zero-shot generalized to unseen objects, scenes, and platforms.",
              },
              {
                n: "15 platforms",
                t: "Qwen-RobotManip converted egocentric human demos into robot trajectories across 15 embodiments — cross-embodiment conversion is industrial, not aspirational.",
              },
            ].map((e) => (
              <div key={e.n} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, padding: 20 }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: "#F5B08A", marginBottom: 8 }}>{e.n}</div>
                <p style={{ fontSize: 14.5, lineHeight: 1.6, color: C.darkText, margin: 0 }}>{e.t}</p>
              </div>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,0.18)", borderRadius: 16, padding: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: C.darkMuted, marginBottom: 10 }}>
              What we don't claim
            </div>
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14.5, lineHeight: 1.7, color: C.darkText }}>
              <li>Embodiment-agnostic isn't gap-free: egocentric sensing can widen the human-to-robot gap, so we ship the calibration metadata bridging requires — not zero-shot promises for high-precision or whole-body tasks.</li>
              <li>Marginal utility past the 10,000th hour is untested; if amplification engines need only a handful of seeds per task family, our moat is protocol quality, diversity guarantees, rights management, and curation — not volume.</li>
              <li>Mid-size foundation-model teams without in-house curation are our wedge; large labs may keep pipelines internal.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* footer */}
      <footer style={{ maxWidth: 1120, margin: "0 auto", padding: "36px 20px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <IconLogo size={22} />
          <span style={{ fontWeight: 700, fontSize: 15 }}>GripData Foundry</span>
          <span style={{ color: C.muted, fontSize: 14 }}>— seed demonstrations, minted worldwide.</span>
        </div>
        <button
          type="button"
          data-cta="footer-cta"
          onClick={() => scrollTo("order")}
          style={{ background: C.ink, color: "#fff", border: "none", borderRadius: 10, padding: "11px 18px", fontSize: 15, fontWeight: 600, cursor: "pointer" }}
        >
          Start a 20-hour pilot
        </button>
      </footer>
    </div>
  );
}
