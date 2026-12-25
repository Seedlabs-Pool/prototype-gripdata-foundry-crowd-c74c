import React, { useMemo, useState } from "react";
import { SEEDS, TASK_FAMILIES, REGIONS, FORMATS, TIERS, type Seed } from "./data";

const C = {
  bg: "#0A0F1C",
  surface: "#111A2C",
  border: "#263852",
  text: "#EDF2FB",
  muted: "#A9BBD6",
  teal: "#2DD4BF",
  tealInk: "#04302B",
  amber: "#FBBF24",
};

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const num = (n: number) => n.toLocaleString("en-US");

const P = {
  check: "M20 6 9 17l-5-5",
  rig: "M4 7h3l2-2h6l2 2h3v12H4z M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7",
  list: "M9 6h11 M9 12h11 M9 18h11 M4 5.5l1.2 1.2L7.5 4.4 M4 11.5l1.2 1.2 2.3-2.3 M4 17.5l1.2 1.2 2.3-2.3",
  shield: "M12 3l7 3v5.5c0 4.2-2.9 7.4-7 8.5-4.1-1.1-7-4.3-7-8.5V6z M9 12l2 2 4-4.5",
  spark: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z",
  arrow: "M5 12h13 M12 6l6 6-6 6",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3.5 9h17 M3.5 15h17 M12 3c-3.4 3.4-3.4 14.6 0 18 M12 3c3.4 3.4 3.4 14.6 0 18",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7.5V12l3 2.5",
  layers: "M12 3 3 8l9 5 9-5-9-5z M6.5 12.4 3 14.4l9 5 9-5-3.5-2 M6.5 16.9 3 18.9l9 5 9-5-3.5-2",
  chevron: "M8 10l4 4 4-4",
};

function Icon({ d, size = 18, color }: { d: string; size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color || "currentColor"}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d={d} />
    </svg>
  );
}

function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect x="13" y="3" width="6" height="6" rx="1.6" fill={C.teal} />
      <path d="M16 9v7" stroke={C.teal} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 16 7.5 25.5 M16 16l8.5 9.5" stroke={C.teal} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path
        d="M7.5 25.5 5 20.5 M7.5 25.5 12.5 24 M24.5 25.5 27 20.5 M24.5 25.5 19.5 24"
        stroke={C.amber}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

const card: React.CSSProperties = {
  background: C.surface,
  border: "1px solid " + C.border,
  borderRadius: 14,
  padding: 20,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "#0C1424",
  color: C.text,
  border: "1px solid " + C.border,
  borderRadius: 10,
  padding: "10px 12px",
  fontSize: 15,
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 14.5,
  fontWeight: 600,
  color: C.muted,
  marginBottom: 7,
};

const btnPrimary: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  background: C.teal,
  color: C.tealInk,
  fontWeight: 700,
  fontSize: 16,
  border: "none",
  borderRadius: 12,
  padding: "13px 22px",
  cursor: "pointer",
};

const btnGhost: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  color: C.text,
  fontWeight: 600,
  fontSize: 15,
  border: "1px solid " + C.border,
  borderRadius: 12,
  padding: "12px 20px",
  textDecoration: "none",
  background: "transparent",
  cursor: "pointer",
};

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 12,
        padding: "9px 0",
        borderBottom: "1px solid " + C.border,
        fontSize: 15,
      }}
    >
      <span style={{ color: C.muted }}>{k}</span>
      <span style={{ fontWeight: 600, textAlign: "right" }}>{v}</span>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  sub,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} style={{ padding: "58px 0", scrollMarginTop: 70 }}>
      <div className="gf-wrap">
        <div style={{ marginBottom: 26, maxWidth: 740 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: C.teal,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            {eyebrow}
          </div>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 32px)", margin: "0 0 10px", fontWeight: 800, lineHeight: 1.15 }}>
            {title}
          </h2>
          <p style={{ margin: 0, color: C.muted, fontSize: 16.5, lineHeight: 1.55 }}>{sub}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

const stats = [
  { icon: P.clock, k: "10,400+ hrs", v: "collected on UMI-G2 rigs" },
  { icon: P.globe, k: "38 countries", v: "household scene diversity" },
  { icon: P.layers, k: "15 embodiments", v: "target formats aligned" },
  { icon: P.shield, k: "96% QA pass rate", v: "calibration-certified clips" },
];

const steps = [
  {
    icon: P.rig,
    t: "Standardized UMI rigs",
    d: "Handheld gripper rigs with a calibrated wrist camera and aligned depth. Each demo records wrist-pose trajectories plus gripper state in an embodiment-agnostic action format — no robot, no teleop rig, required.",
  },
  {
    icon: P.list,
    t: "Guided capture, enforced protocol",
    d: "Paid collectors follow in-app checklists for scene, lighting, and object diversity. Calibration and sync checks run on-device before a clip is accepted — rigor embedded in hardware and app, not on-site supervision.",
  },
  {
    icon: P.shield,
    t: "QA, curation, delivery",
    d: "Outlier filtering, clip-level quality scoring, and harmonization into your training format — LeRobot, OpenX-style shards, or cross-embodiment UMI — with full calibration and hand-eye metadata attached.",
  },
];

const bars = [
  { label: "3h robot-only demos", score: 74, note: "baseline" },
  { label: "2h robot + 1h UMI seed demos", score: 128, note: "co-trained" },
  { label: "co-trained, seed data removed", score: 68, note: "−47% vs co-trained" },
];

const limits = [
  {
    t: "No zero-shot promises for whole-body or high-torque work",
    d: "HoMMI showed egocentric sensing can widen the human-to-robot gap. We ship the calibration and hand-eye metadata that policy-side bridging requires — and bound our claims to what the evidence supports.",
  },
  {
    t: "Marginal utility past 10,000 hours is untested",
    d: "EgoMimic's favorable scaling was measured at the hour scale. That is why we price per seed and per generalization gain, not per hour of footage.",
  },
  {
    t: "If amplification engines need only a handful of seeds",
    d: "…then raw-volume demand shrinks — and our moat shifts to protocol quality, diversity guarantees, rights and consent management, and curation. We would rather sell you that than hours.",
  },
];

export default function App() {
  const [task, setTask] = useState(TASK_FAMILIES[0]);
  const [seedCount, setSeedCount] = useState(500);
  const [selRegions, setSelRegions] = useState<string[]>(["North America", "Europe", "East Asia"]);
  const [depth, setDepth] = useState(true);
  const [format, setFormat] = useState("umi");
  const [tierId, setTierId] = useState("pro");
  const [orderId, setOrderId] = useState<string | null>(null);

  const [fRegion, setFRegion] = useState("All");
  const [fTask, setFTask] = useState("All");
  const [minQa, setMinQa] = useState(85);
  const [openId, setOpenId] = useState<string | null>(null);

  const [ampSeeds, setAmpSeeds] = useState(500);
  const [ampMult, setAmpMult] = useState(12);

  const tier = TIERS.find((t) => t.id === tierId) || TIERS[0];
  const fmt = FORMATS.find((f) => f.id === format) || FORMATS[0];

  const quote = useMemo(() => {
    const perSeed = tier.perSeed + (depth ? 70 : 0);
    const diversity = 1 + 0.04 * Math.max(0, selRegions.length - 1);
    const total = seedCount * perSeed * diversity;
    const households = Math.ceil(seedCount / 5.5);
    const weeks = Math.ceil(
      2.5 + seedCount / 350 + Math.max(0, selRegions.length - 1) * 0.4 + (tierId === "pro" ? 1 : 0)
    );
    const divIndex = Math.min(98, 38 + selRegions.length * 9 + (depth ? 6 : 0));
    const trajectories = depth ? seedCount * tier.mult : 0;
    return { perSeed: perSeed * diversity, total, households, weeks, divIndex, trajectories };
  }, [seedCount, selRegions, depth, tier, tierId]);

  const shown = useMemo(
    () =>
      SEEDS.filter(
        (s) =>
          (fRegion === "All" || s.region === fRegion) &&
          (fTask === "All" || s.task === fTask) &&
          s.qa >= minQa
      ),
    [fRegion, fTask, minQa]
  );

  const ampTraj = ampSeeds * ampMult;
  const ampHours = Math.round((ampTraj * 42) / 3600);
  const realHours = Math.round((ampSeeds * 42) / 3600);

  const toggleRegion = (r: string) =>
    setSelRegions((prev) =>
      prev.includes(r) ? (prev.length > 1 ? prev.filter((x) => x !== r) : prev) : [...prev, r]
    );

  const scrollToOrder = () =>
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const metaFor = (s: Seed) =>
    JSON.stringify(
      {
        demo_id: s.id,
        task_family: s.task,
        rig: "GripData UMI-G2 (parallel gripper, 92 mm)",
        action_format: "cross_embodiment_umi_v2",
        wrist_pose: { frame: "rig_base", units: "m, rad", hz: 30 },
        gripper: { type: "parallel", max_width_mm: 92, state_hz: 30 },
        wrist_camera: { model: "RealSense D405", rgb: "1280x720@30", depth: "aligned to RGB" },
        calibration: {
          hand_eye_residual_mm: s.residualMm,
          reprojection_rmse_px: 0.42,
          verified_on_device: true,
        },
        scene_scan: "gsplat_world.ply",
        scene: s.scene,
        lighting: s.lighting,
        region: s.region,
        collector: s.collector,
        consent: "recorded — commercial training license",
        qa: { clip_score: s.qa, outlier_filter: "passed" },
      },
      null,
      2
    );

  const navLink: React.CSSProperties = { color: C.muted, textDecoration: "none", fontSize: 14.5 };

  return (
    <div>
      <style>{`
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
        body { margin: 0; background: ${C.bg}; color: ${C.text}; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; font-size: 16px; line-height: 1.5; -webkit-font-smoothing: antialiased; }
        .gf-wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
        .gf-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px; }
        .gf-ob { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(300px, 1fr); gap: 24px; align-items: start; }
        .gf-amp { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 1fr); gap: 24px; align-items: stretch; }
        .gf-seeds { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 14px; }
        @media (max-width: 920px) { .gf-ob, .gf-amp { grid-template-columns: 1fr; } }
        input[type="range"] { accent-color: ${C.teal}; width: 100%; margin: 0; }
        a { color: ${C.teal}; }
      `}</style>

      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(10,15,28,0.93)",
          borderBottom: "1px solid " + C.border,
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          className="gf-wrap"
          style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", paddingTop: 12, paddingBottom: 12 }}
        >
          <Logo />
          <div style={{ marginRight: "auto" }}>
            <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: 0.2 }}>GripData Foundry</div>
            <div style={{ fontSize: 12.5, color: C.muted, marginTop: 1 }}>
              Cross-embodiment demo seeds for VLA teams
            </div>
          </div>
          <nav style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }} aria-label="Sections">
            <a href="#how" style={navLink}>How it works</a>
            <a href="#order" style={navLink}>Order builder</a>
            <a href="#library" style={navLink}>Seed library</a>
            <a href="#amplify" style={navLink}>Amplification</a>
          </nav>
        </div>
      </header>

      <section
        style={{
          padding: "76px 0 44px",
          background: "radial-gradient(900px 420px at 18% -12%, #14304A 0%, " + C.bg + " 62%)",
        }}
      >
        <div className="gf-wrap">
          <div style={{ maxWidth: 860 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13.5,
                fontWeight: 600,
                color: C.teal,
                border: "1px solid " + C.border,
                borderRadius: 999,
                padding: "6px 12px",
                marginBottom: 20,
                background: "rgba(45,212,191,0.07)",
              }}
            >
              <Icon d={P.spark} size={15} /> Demonstration-data foundry for robot foundation-model teams
            </div>
            <h1
              style={{
                fontSize: "clamp(34px, 6vw, 54px)",
                lineHeight: 1.08,
                margin: "0 0 8px",
                fontWeight: 800,
                letterSpacing: -0.5,
              }}
            >
              GripData Foundry
            </h1>
            <p
              style={{
                fontSize: "clamp(17px, 2.4vw, 21px)",
                lineHeight: 1.45,
                margin: "0 0 14px",
                fontWeight: 600,
                maxWidth: 720,
              }}
            >
              Order curated, RGBD-captured manipulation seed demos the way you order compute.
            </p>
            <p style={{ fontSize: 16.5, lineHeight: 1.6, color: C.muted, margin: "0 0 28px", maxWidth: 720 }}>
              Crowd collectors on standardized UMI rigs record kitchen, table, and pantry tasks in diverse real
              households. Every clip ships cross-embodiment-aligned — wrist-pose trajectories, gripper state,
              calibration metadata, and a scene scan — ready to co-train EgoMimic-style and amplify WANDA-style.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <button data-cta="request-pilot" type="button" onClick={scrollToOrder} style={btnPrimary}>
                Request a 500-seed pilot <Icon d={P.arrow} size={17} color={C.tealInk} />
              </button>
              <a href="#library" style={btnGhost}>
                Browse the seed library
              </a>
            </div>
            <p style={{ margin: "18px 0 0", fontSize: 14.5, color: C.muted, maxWidth: 680 }}>
              For VLA teams that co-train human and robot data — mid-size foundation-model labs through
              Optimus-class programs.
            </p>
          </div>
          <div className="gf-cards" style={{ marginTop: 42 }}>
            {stats.map((s) => (
              <div key={s.k} style={{ ...card, display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span style={{ color: C.teal, display: "flex", marginTop: 3 }}>
                  <Icon d={s.icon} size={20} />
                </span>
                <div>
                  <div style={{ fontSize: 21, fontWeight: 800 }}>{s.k}</div>
                  <div style={{ fontSize: 14.5, color: C.muted, marginTop: 2 }}>{s.v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section
        id="how"
        eyebrow="The pipeline"
        title="Rigs, protocol, curation — sold as one product"
        sub="Three pieces, one order. The foundry recruits collectors, ships hardware, enforces protocol, and delivers training-ready data with calibration metadata."
      >
        <div className="gf-cards">
          {steps.map((s, i) => (
            <div key={s.t} style={{ ...card, padding: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    background: "rgba(45,212,191,0.12)",
                    color: C.teal,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon d={s.icon} size={20} />
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: C.muted, letterSpacing: 1 }}>
                  STEP 0{i + 1}
                </span>
              </div>
              <div style={{ fontSize: 17.5, fontWeight: 700, marginBottom: 8 }}>{s.t}</div>
              <p style={{ margin: 0, color: C.muted, fontSize: 15, lineHeight: 1.6 }}>{s.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="order"
        eyebrow="Order builder"
        title="Configure a seed order"
        sub="Seeds, not raw hours. Pick a task family, a diversity footprint, and a delivery format — the quote updates live."
      >
        <div className="gf-ob">
          <div style={{ ...card, padding: 24, display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <label htmlFor="task" style={labelStyle}>
                Task family
              </label>
              <select id="task" value={task} onChange={(e) => setTask(e.target.value)} style={inputStyle}>
                {TASK_FAMILIES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="seeds" style={labelStyle}>
                Seed demos — <strong style={{ color: C.text }}>{num(seedCount)}</strong>
              </label>
              <input
                id="seeds"
                type="range"
                min={50}
                max={2000}
                step={25}
                value={seedCount}
                onChange={(e) => setSeedCount(Number(e.target.value))}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                  color: C.muted,
                  marginTop: 4,
                }}
              >
                <span>50</span>
                <span>2,000</span>
              </div>
            </div>

            <div>
              <span style={labelStyle}>Scene diversity — regions</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {REGIONS.map((r) => {
                  const on = selRegions.includes(r);
                  return (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleRegion(r)}
                      style={{
                        fontSize: 14,
                        padding: "7px 13px",
                        borderRadius: 999,
                        cursor: "pointer",
                        border: "1px solid " + (on ? C.teal : C.border),
                        background: on ? "rgba(45,212,191,0.14)" : "transparent",
                        color: on ? C.teal : C.muted,
                        fontWeight: on ? 700 : 500,
                      }}
                    >
                      {r}
                    </button>
                  );
                })}
              </div>
              <div style={{ fontSize: 13.5, color: C.muted, marginTop: 9 }}>
                Across {selRegions.length} region{selRegions.length > 1 ? "s" : ""}, roughly{" "}
                {num(quote.households)} distinct households.
              </div>
            </div>

            <div>
              <label
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  cursor: "pointer",
                  fontSize: 15,
                  color: C.text,
                }}
              >
                <input
                  type="checkbox"
                  checked={depth}
                  onChange={(e) => setDepth(e.target.checked)}
                  style={{ marginTop: 3, width: 17, height: 17, accentColor: C.teal }}
                />
                <span>
                  RGBD + Gaussian-splat scene scans{" "}
                  <span style={{ color: C.muted, fontSize: 14 }}>
                    (+$70/seed — makes every demo an amplifiable substrate)
                  </span>
                </span>
              </label>
            </div>

            <div>
              <label htmlFor="format" style={labelStyle}>
                Delivery format
              </label>
              <select id="format" value={format} onChange={(e) => setFormat(e.target.value)} style={inputStyle}>
                {FORMATS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span style={labelStyle}>Curation tier</span>
              <div style={{ display: "grid", gap: 10 }}>
                {TIERS.map((t) => (
                  <label
                    key={t.id}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      padding: "12px 14px",
                      border: "1px solid " + (tierId === t.id ? C.teal : C.border),
                      borderRadius: 12,
                      background: tierId === t.id ? "rgba(45,212,191,0.08)" : "transparent",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="radio"
                      name="tier"
                      checked={tierId === t.id}
                      onChange={() => setTierId(t.id)}
                      style={{ marginTop: 3, accentColor: C.teal }}
                    />
                    <span>
                      <span style={{ fontWeight: 700, fontSize: 15.5 }}>
                        {t.label} — {money(t.perSeed)}/seed
                      </span>
                      <span style={{ display: "block", color: C.muted, fontSize: 14, marginTop: 2 }}>
                        {t.blurb}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div style={{ ...card, padding: 24, position: "sticky", top: 84 }}>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 700,
                letterSpacing: 1.2,
                textTransform: "uppercase",
                color: C.teal,
                marginBottom: 6,
              }}
            >
              Live quote
            </div>
            <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 4 }}>{task}</div>
            <div style={{ fontSize: 14, color: C.muted, marginBottom: 12, lineHeight: 1.45 }}>{fmt.label}</div>
            <Row k="Seed demos" v={num(seedCount)} />
            <Row k="Distinct households" v={"~" + num(quote.households)} />
            <Row k="Regions" v={selRegions.join(", ")} />
            <Row k="RGBD + scene scans" v={depth ? "Included" : "Not included"} />
            <Row k="Diversity index" v={quote.divIndex + " / 100"} />
            <Row k="Est. delivery" v={quote.weeks + " weeks"} />
            <Row
              k="Amplification-ready"
              v={depth ? "Yes — est. " + num(quote.trajectories) + " trajectories" : "No — add RGBD"}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: 12,
                padding: "14px 0 4px",
              }}
            >
              <span style={{ fontSize: 15, color: C.muted }}>Total</span>
              <span style={{ fontSize: 26, fontWeight: 800 }}>{money(quote.total)}</span>
            </div>
            <div style={{ fontSize: 13.5, color: C.muted, marginBottom: 16 }}>
              {money(quote.perSeed)} per effective seed · {selRegions.length} regions
            </div>
            {orderId ? (
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  border: "1px solid " + C.teal,
                  background: "rgba(45,212,191,0.08)",
                  borderRadius: 12,
                  padding: 14,
                }}
              >
                <span style={{ color: C.teal, display: "flex", marginTop: 2 }}>
                  <Icon d={P.check} size={20} />
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15.5 }}>Pilot request received — {orderId}</div>
                  <p style={{ margin: "6px 0 0", color: C.muted, fontSize: 14, lineHeight: 1.5 }}>
                    A foundry data engineer replies within one business day with a scene-diversity plan, a
                    collector roster, and a 25-seed sample pack in {fmt.label}.
                  </p>
                </div>
              </div>
            ) : (
              <button
                data-cta="send-pilot-request"
                type="button"
                onClick={() => setOrderId("GF-" + Math.floor(1000 + Math.random() * 9000))}
                style={{ ...btnPrimary, width: "100%", justifyContent: "center" }}
              >
                Send pilot request
              </button>
            )}
            <p style={{ fontSize: 13, color: C.muted, margin: "12px 0 0", lineHeight: 1.5 }}>
              Pilot orders include a 25-seed sample pack and a scene-diversity plan before full collection
              starts. Volume pricing applies above 1,000 seeds.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="library"
        eyebrow="Seed library"
        title="Sample the inventory"
        sub="A slice of recently QA-passed clips. Filter by region, task, and quality floor, then inspect the metadata that ships with every demo."
      >
        <div
          style={{
            ...card,
            padding: 18,
            marginBottom: 18,
            display: "flex",
            gap: 18,
            flexWrap: "wrap",
            alignItems: "flex-end",
          }}
        >
          <div style={{ minWidth: 190, flex: "1 1 190px" }}>
            <label htmlFor="f-region" style={labelStyle}>
              Region
            </label>
            <select id="f-region" value={fRegion} onChange={(e) => setFRegion(e.target.value)} style={inputStyle}>
              <option value="All">All regions</option>
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div style={{ minWidth: 210, flex: "1.4 1 210px" }}>
            <label htmlFor="f-task" style={labelStyle}>
              Task family
            </label>
            <select id="f-task" value={fTask} onChange={(e) => setFTask(e.target.value)} style={inputStyle}>
              <option value="All">All tasks</option>
              {TASK_FAMILIES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div style={{ minWidth: 180, flex: "1 1 180px" }}>
            <label htmlFor="f-qa" style={labelStyle}>
              Minimum QA score — {minQa}
            </label>
            <input
              id="f-qa"
              type="range"
              min={80}
              max={100}
              value={minQa}
              onChange={(e) => setMinQa(Number(e.target.value))}
            />
          </div>
          <div style={{ fontSize: 14.5, color: C.muted, paddingBottom: 8 }}>
            Showing {shown.length} of {SEEDS.length} sample seeds
          </div>
        </div>

        <div className="gf-seeds">
          {shown.map((s) => (
            <div key={s.id} style={{ ...card, padding: 18, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: C.teal, letterSpacing: 0.4 }}>{s.task}</div>
                  <div style={{ fontSize: 16.5, fontWeight: 700, marginTop: 2, wordBreak: "break-word" }}>{s.id}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 19, fontWeight: 800, color: s.qa >= 90 ? C.teal : C.amber }}>{s.qa}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>QA score</div>
                </div>
              </div>
              <div style={{ fontSize: 14.5, color: C.muted, lineHeight: 1.5 }}>
                {s.scene} · {s.region} · {s.durationSec}s · hand-eye residual {s.residualMm} mm
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {s.objects.map((o) => (
                  <span
                    key={o}
                    style={{
                      fontSize: 12.5,
                      padding: "3px 9px",
                      borderRadius: 999,
                      border: "1px solid " + C.border,
                      color: C.muted,
                    }}
                  >
                    {o}
                  </span>
                ))}
              </div>
              <div style={{ height: 6, background: "#0C1424", borderRadius: 999, overflow: "hidden" }}>
                <div
                  style={{
                    width: s.qa + "%",
                    height: "100%",
                    background: s.qa >= 90 ? C.teal : C.amber,
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => setOpenId(openId === s.id ? null : s.id)}
                aria-expanded={openId === s.id}
                style={{
                  ...btnGhost,
                  padding: "8px 14px",
                  fontSize: 14,
                  alignSelf: "flex-start",
                  color: C.teal,
                }}
              >
                {openId === s.id ? "Hide metadata" : "View shipping metadata"}
                <span
                  style={{
                    display: "inline-flex",
                    transition: "transform 0.15s",
                    transform: openId === s.id ? "rotate(180deg)" : "none",
                  }}
                >
                  <Icon d={P.chevron} size={15} />
                </span>
              </button>
              {openId === s.id && (
                <pre
                  style={{
                    margin: 0,
                    background: "#0A1322",
                    border: "1px solid " + C.border,
                    borderRadius: 10,
                    padding: 12,
                    fontSize: 12.5,
                    lineHeight: 1.55,
                    overflowX: "auto",
                    color: "#BFE9E2",
                  }}
                >
                  {metaFor(s)}
                </pre>
              )}
            </div>
          ))}
        </div>
        {shown.length === 0 && (
          <div style={{ ...card, padding: 24, color: C.muted, textAlign: "center" }}>
            No seeds match these filters — loosen the QA floor or pick another region.
          </div>
        )}
      </Section>

      <Section
        id="amplify"
        eyebrow="Amplification"
        title="One seed, many trajectories"
        sub="Each RGBD seed is an amplifiable substrate — multiply it WANDA-style without another hour of human collection."
      >
        <div className="gf-amp">
          <div style={{ ...card, padding: 24 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
              <span style={{ color: C.amber, display: "flex" }}>
                <Icon d={P.spark} size={20} />
              </span>
              <strong style={{ fontSize: 17 }}>Synthetic amplification, grounded in real seeds</strong>
            </div>
            <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.55, margin: "0 0 20px" }}>
              Every RGBD seed ships with a Gaussian-splat scene scan, so your team can multiply trajectories —
              rearranged contact-rich segments, corrective state expansion, generated worlds — without further
              human collection. We mint the seeds; you run the engine.
            </p>
            <label htmlFor="amp-seeds" style={labelStyle}>
              Seed demos in — <strong style={{ color: C.text }}>{num(ampSeeds)}</strong>
            </label>
            <input
              id="amp-seeds"
              type="range"
              min={50}
              max={2000}
              step={25}
              value={ampSeeds}
              onChange={(e) => setAmpSeeds(Number(e.target.value))}
            />
            <div style={{ height: 18 }} />
            <label htmlFor="amp-mult" style={labelStyle}>
              Amplification multiplier — <strong style={{ color: C.text }}>×{ampMult}</strong>
            </label>
            <input
              id="amp-mult"
              type="range"
              min={4}
              max={20}
              step={1}
              value={ampMult}
              onChange={(e) => setAmpMult(Number(e.target.value))}
            />
          </div>
          <div style={{ ...card, padding: 24 }}>
            <Row k="Seed demos in" v={num(ampSeeds)} />
            <Row k="Training trajectories out" v={num(ampTraj)} />
            <Row k="Equivalent raw-collection hours" v={"~" + num(ampHours) + " h"} />
            <Row k="Collector hours actually needed" v={"~" + num(realHours) + " h"} />
            <div style={{ marginTop: 14, fontSize: 14, color: C.muted, lineHeight: 1.55 }}>
              Amplification requires RGBD + scene scans. Real seeds stay in the mix as grounding — synthetic
              segments are interleaved, not substituted.
            </div>
          </div>
        </div>

        <div style={{ ...card, padding: 22, marginTop: 24 }}>
          <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4 }}>
            Co-training beats robot-only hours (EgoMimic, Object-in-Bowl)
          </div>
          <p style={{ color: C.muted, fontSize: 14.5, margin: "0 0 16px", lineHeight: 1.5 }}>
            Published result: 2h robot + 1h human UMI-style data scored 128 vs 74 for 3h robot-only, and removing
            the human data dropped the score by 47% — one hour of hand data was worth more than one hour of robot
            data.
          </p>
          {bars.map((b) => (
            <div key={b.label} style={{ marginBottom: 13 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                  fontSize: 14.5,
                  marginBottom: 5,
                  flexWrap: "wrap",
                }}
              >
                <span>{b.label}</span>
                <span style={{ color: C.muted }}>
                  {b.score} pts — {b.note}
                </span>
              </div>
              <div style={{ height: 10, background: "#0C1424", borderRadius: 999, overflow: "hidden" }}>
                <div
                  style={{
                    width: (b.score / 140) * 100 + "%",
                    height: "100%",
                    background: b.score === 128 ? C.teal : b.score === 74 ? "#5B7396" : C.amber,
                    borderRadius: 999,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="spec"
        eyebrow="Delivery spec"
        title="What ships with every clip"
        sub="Calibration and consent metadata attached per episode, in whatever format your training stack ingests."
      >
        <div className="gf-amp">
          <div style={{ ...card, padding: 24 }}>
            <strong style={{ fontSize: 17 }}>Every clip is a substrate, not just a trajectory</strong>
            <ul style={{ margin: "14px 0 0", paddingLeft: 20, color: C.muted, fontSize: 15, lineHeight: 1.75 }}>
              <li>Wrist-pose trajectory + gripper state at 30 Hz, in an embodiment-agnostic frame</li>
              <li>Aligned RGBD from the calibrated wrist camera</li>
              <li>Hand-eye extrinsics, residuals, and reprojection error — the metadata policy-side bridging needs</li>
              <li>Gaussian-splat scene scan for world-reconstruction amplification</li>
              <li>Collector consent and commercial-training license, tracked per clip</li>
            </ul>
          </div>
          <pre
            style={{
              ...card,
              margin: 0,
              padding: 18,
              fontSize: 12.5,
              lineHeight: 1.6,
              overflowX: "auto",
              color: "#BFE9E2",
            }}
          >
            {metaFor(SEEDS[0])}
          </pre>
        </div>
      </Section>

      <Section
        eyebrow="Honest limits"
        title="What we don't claim"
        sub="A data supply chain earns trust by bounding its promises."
      >
        <div className="gf-cards">
          {limits.map((l) => (
            <div key={l.t} style={{ ...card, padding: 22 }}>
              <div style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>{l.t}</div>
              <p style={{ margin: 0, color: C.muted, fontSize: 15, lineHeight: 1.6 }}>{l.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <footer style={{ borderTop: "1px solid " + C.border, padding: "36px 0 48px", marginTop: 8 }}>
        <div className="gf-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
          <Logo size={26} />
          <div style={{ marginRight: "auto" }}>
            <div style={{ fontWeight: 800 }}>GripData Foundry</div>
            <div style={{ fontSize: 13.5, color: C.muted, marginTop: 1 }}>
              Demonstration seeds, minted like compute.
            </div>
          </div>
          <div style={{ fontSize: 13.5, color: C.muted, maxWidth: 420 }}>
            Interactive prototype — all clips, collectors, and figures are illustrative mock data.
          </div>
        </div>
      </footer>
    </div>
  );
}
