import { useEffect, useMemo, useState } from 'react';
import { SEEDS, TASK_FAMILIES, REGIONS, FORMATS, PIPELINE_STAGES, EVIDENCE } from './data';
import type { Seed } from './data';

/* ---------- icons (inline SVG only) ---------- */
type Ic = { size?: number };

const Logo = ({ size = 26 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 32 32' aria-hidden='true' focusable='false'>
    <path d='M16 2.6 27.4 9.1v13.8L16 29.4 4.6 22.9V9.1L16 2.6Z' fill='none' stroke='currentColor' strokeWidth='2' />
    <path d='M11 10v5.4l3.6 3.6M21 10v5.4l-3.6 3.6' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
    <circle cx='16' cy='21.4' r='1.9' fill='currentColor' />
  </svg>
);
const Check = ({ size = 16 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><path d='M4.5 12.5l5 5L20 6.5' /></svg>
);
const X = ({ size = 18 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' aria-hidden='true'><path d='M6 6l12 12M18 6L6 18' /></svg>
);
const ArrowRight = ({ size = 16 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><path d='M4 12h15M13 6l6 6-6 6' /></svg>
);
const Play = ({ size = 15 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M7.5 4.8v14.4L20 12 7.5 4.8Z' /></svg>
);
const Download = ({ size = 15 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><path d='M12 4v11M7 11l5 5 5-5M5 20h14' /></svg>
);
const Depth = ({ size = 14 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.9' aria-hidden='true'><circle cx='12' cy='12' r='9' /><circle cx='12' cy='12' r='5' /><circle cx='12' cy='12' r='1.3' fill='currentColor' stroke='none' /></svg>
);
const Globe = ({ size = 14 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.9' aria-hidden='true'><circle cx='12' cy='12' r='9' /><path d='M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18' /></svg>
);
const Gauge = ({ size = 15 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.9' strokeLinecap='round' aria-hidden='true'><path d='M5 19a9 9 0 1 1 14 0' /><path d='M12 14l4.2-4.2' /><circle cx='12' cy='14' r='1.3' fill='currentColor' stroke='none' /></svg>
);
const Shield = ({ size = 16 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.9' strokeLinejoin='round' aria-hidden='true'><path d='M12 3l7 3v5.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6l7-3Z' /></svg>
);
const Layers = ({ size = 20 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.9' strokeLinejoin='round' aria-hidden='true'><path d='M12 3l9 5-9 5-9-5 9-5Z' /><path d='M3.5 13l8.5 4.7L20.5 13' /></svg>
);
const SparkStar = ({ size = 14 }: Ic) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M12 2.5l2.3 6.2 6.2 2.3-6.2 2.3L12 19.5l-2.3-6.2L3.5 11l6.2-2.3L12 2.5Z' /></svg>
);

/* ---------- sparkline ---------- */
function Spark({ data, h = 44, stroke = 'var(--accent)' }: { data: number[]; h?: number; stroke?: string }) {
  const w = 240;
  const n = data.length;
  const pts = data.map((v, i) => `${((i / (n - 1)) * w).toFixed(1)},${(h - v * (h - 6) - 3).toFixed(1)}`);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width='100%' height={h} role='img' aria-label='Gripper aperture trace across the demonstration' preserveAspectRatio='none'>
      <polygon points={`0,${h} ${pts.join(' ')} ${w},${h}`} fill='rgba(255,138,61,.10)' />
      <polyline points={pts.join(' ')} fill='none' stroke={stroke} strokeWidth='2' strokeLinejoin='round' strokeLinecap='round' />
    </svg>
  );
}

/* ---------- static copy ---------- */
const STEPS = [
  { title: 'Rig kits ship to collectors', body: 'Handheld UMI frame, calibrated RGBD camera, and instrumented gripper. Every take records embodiment-agnostic wrist-pose trajectories plus gripper state — and depth plus a scene scan, so each demo is an amplifiable substrate.' },
  { title: 'Protocol runs in the app', body: 'Paid collectors follow guided task scripts. Scene, lighting, and object-diversity checklists are enforced per clip, with calibration re-verification before every session.' },
  { title: 'QA line, then delivery', body: 'Calibration audits, outlier filtering, and clip-level scoring — then harmonization into LeRobot, Open X, or RDT-2 UMI specs with full calibration metadata attached.' },
];

type AmpKey = 'corrective' | 'contact' | 'worlds';
const AMP_OPTS: { id: AmpKey; name: string; gain: number; desc: string }[] = [
  { id: 'corrective', name: 'Corrective state expansion', gain: 8, desc: 'Perturb-and-correct variants around each real trajectory' },
  { id: 'contact', name: 'Contact-rich rearrangement', gain: 10, desc: 'Recombined grasp and placement segments in reconstructed scenes' },
  { id: 'worlds', name: 'Generated 3D worlds', gain: 6, desc: 'Novel scene layouts from your scene-scan library' },
];

const WHY = [
  { icon: <Layers size={20} />, title: 'Every seed is a substrate', body: 'Rigs capture RGBD and full scene scans, so each demo ships ready for Gaussian-splat amplification — in your engine or ours. You buy seeds once and multiply them yourself.' },
  { icon: <Gauge size={20} />, title: 'Priced per generalization gain', body: 'SLAs track diversity guarantees and per-seed amplification yield, not raw hours. Volume discounts reward seed count and diversity — never padding.' },
  { icon: <Shield size={20} />, title: 'We sell what synthesis cannot fake', body: 'Real scene and object diversity, real contact dynamics, and rare edge cases — the seeds and real-world grounding that amplification engines still need.' },
];

const nf = new Intl.NumberFormat('en-US');
const money = (n: number) => '$' + nf.format(Math.round(n));
const dur = (s: number) => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

/* ---------- styles ---------- */
const css = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
:root{--bg:#0D1117;--surface:#151B26;--surface2:#1B2331;--border:#2A3547;--text:#E9EEF6;--muted:#9FADC0;--accent:#FF8A3D;--accent-ink:#1A1208;--accent-soft:rgba(255,138,61,.12);--good:#5BD08C;--warn:#F2C14E;--radius:14px}
body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,'Segoe UI',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif;font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
svg{display:block}
a{color:inherit}
.wrap{max-width:1120px;margin:0 auto;padding-left:20px;padding-right:20px}
.sec{padding-top:76px}
section[id]{scroll-margin-top:88px}
h1,h2,h3,h4{margin:0;letter-spacing:-.02em;font-weight:700}
h1{font-size:clamp(30px,5vw,46px);line-height:1.08;margin:16px 0 18px}
h2{font-size:clamp(24px,3.4vw,32px);margin:10px 0 14px}
h3{font-size:17px;margin-bottom:6px}
p{margin:0 0 10px}
.lead{color:var(--muted);font-size:17px;line-height:1.65;max-width:680px}
.eyebrow{display:inline-block;font-size:12.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.mutedSm{color:var(--muted);font-size:14px;line-height:1.55}
.center{text-align:center}
.hdr{position:sticky;top:0;z-index:60;background:rgba(13,17,23,.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--border)}
.hdrIn{display:flex;align-items:center;gap:22px;min-height:64px;flex-wrap:wrap;padding-top:6px;padding-bottom:6px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;min-width:0}
.brandMark{display:flex;color:var(--accent)}
.brandTxt{display:flex;flex-direction:column;line-height:1.25}
.brandName{font-weight:700;font-size:16px;white-space:nowrap}
.brandTag{font-size:12px;color:var(--muted);white-space:nowrap}
.nav{display:flex;gap:20px;margin-left:auto}
.nav a{color:var(--muted);text-decoration:none;font-size:14.5px;font-weight:600}
.nav a:hover{color:var(--accent)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid transparent;cursor:pointer;font:inherit;font-weight:650;border-radius:11px;padding:12px 20px;font-size:15.5px;text-decoration:none;transition:filter .15s,border-color .15s,color .15s}
.btnPrimary{background:var(--accent);color:var(--accent-ink)}
.btnPrimary:hover{filter:brightness(1.07)}
.btnGhost{background:transparent;color:var(--text);border-color:var(--border)}
.btnGhost:hover{border-color:var(--accent);color:var(--accent)}
.btnSmall{padding:8px 14px;font-size:14px;border-radius:9px}
.btn:disabled{opacity:.45;cursor:not-allowed}
.wide{width:100%}
.on{border-color:var(--accent)!important;color:var(--accent)!important}
.chip{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;border:1px solid var(--border);background:var(--surface2);color:var(--muted);font-size:13px;font-weight:600;line-height:1.3}
.chipOn{background:var(--accent-soft);border-color:rgba(255,138,61,.55);color:var(--accent)}
.chipWarn{border-color:rgba(242,193,78,.5);color:var(--warn)}
.chipBtn{cursor:pointer;font:inherit;font-size:13px;font-weight:600;padding:7px 13px}
.chipRow{display:flex;flex-wrap:wrap;gap:8px}
.hero{background:radial-gradient(1100px 480px at 75% -12%,rgba(255,138,61,.09),transparent 60%),radial-gradient(700px 400px at -10% 10%,rgba(91,208,140,.05),transparent 60%);border-bottom:1px solid var(--border)}
.heroGrid{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:center;padding-top:72px;padding-bottom:60px}
.ctaRow{display:flex;flex-wrap:wrap;gap:12px;margin:26px 0 30px}
.statRow{display:flex;flex-wrap:wrap;gap:34px}
.statRow strong{display:block;font-size:22px}
.statRow span{font-size:13.5px;color:var(--muted)}
.heroCard{padding:22px}
.heroCardTop{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.qaBadge{font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--accent-soft);color:var(--accent);border:1px solid rgba(255,138,61,.4)}
.seedId{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;color:var(--muted);letter-spacing:.04em}
.seedTask{font-size:18px;font-weight:700;margin:2px 0 4px}
.seedMeta{font-size:13.5px;color:var(--muted);margin-bottom:12px}
.heroChips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.ampNote{display:flex;align-items:flex-start;gap:8px;margin-top:14px;padding:10px 12px;border-radius:10px;background:var(--surface2);border:1px solid var(--border);color:var(--muted);font-size:13.5px;line-height:1.5}
.ampNote svg{flex:none;color:var(--accent);margin-top:2px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:20px;min-width:0;overflow-wrap:break-word}
.cardTitle{font-size:15px;font-weight:700;margin:0 0 12px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.cardTitleRow{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.val{color:var(--accent);font-size:15px}
.stack{display:flex;flex-direction:column;gap:18px;min-width:0}
.builderGrid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:26px;align-items:start;margin-top:26px}
.famGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:10px}
.famBtn{display:flex;flex-direction:column;gap:4px;text-align:left;cursor:pointer;font:inherit;background:var(--surface2);border:1px solid var(--border);border-radius:11px;padding:12px 14px;color:var(--text);min-width:0}
.famBtn:hover{border-color:#3B4A61}
.famName{font-weight:700;font-size:14.5px}
.famDesc{font-size:12.5px;color:var(--muted);line-height:1.4}
.famPrice{font-size:12.5px;color:var(--accent);font-weight:700;margin-top:4px}
.famOn{border-color:var(--accent);background:var(--accent-soft)}
.range{width:100%;accent-color:var(--accent);margin:6px 0 12px}
.quickRow{display:flex;flex-wrap:wrap;gap:8px}
.meter{height:6px;border-radius:999px;background:var(--surface2);border:1px solid var(--border);overflow:hidden;margin:12px 0 8px}
.meter>div{height:100%;background:var(--accent);border-radius:999px;transition:width .3s}
.optList{display:flex;flex-direction:column;gap:8px;margin:12px 0 4px}
.opt{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px solid var(--border);border-radius:11px;background:var(--surface2);cursor:pointer}
.opt input{accent-color:var(--accent);margin-top:3px;width:16px;height:16px;flex:none}
.optOn{border-color:rgba(255,138,61,.5)}
.optBody{display:flex;flex-direction:column;gap:2px;min-width:0}
.optName{font-weight:700;font-size:14.5px}
.optTag{font-style:normal;color:var(--accent);font-size:12.5px;margin-left:6px}
.optDesc{font-size:12.5px;color:var(--muted)}
.fmtRow{display:flex;flex-wrap:wrap;gap:8px}
.chipLbl{cursor:pointer}
.chipLbl input{accent-color:var(--accent);width:14px;height:14px;margin:0}
.quoteCard{position:sticky;top:88px}
.qTitle{font-size:17px;margin-bottom:14px}
.qList{display:flex;flex-direction:column;gap:9px;margin:0 0 16px}
.qList>div{display:flex;justify-content:space-between;gap:14px}
.qList dt{color:var(--muted);font-size:14px;flex:none}
.qList dd{margin:0;font-size:14px;font-weight:600;text-align:right}
.qPrice{border-top:1px solid var(--border);padding-top:14px;display:flex;flex-direction:column;gap:8px}
.qLine{display:flex;justify-content:space-between;gap:12px;font-size:14.5px}
.qLine.good{color:var(--good)}
.qTotal{font-size:19px;font-weight:750;padding-top:8px;border-top:1px solid var(--border);margin-top:4px}
.eta{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:13.5px;margin:14px 0}
.eta svg{color:var(--accent);flex:none}
.filterRow{display:flex;flex-wrap:wrap;align-items:flex-end;gap:18px;margin:22px 0 18px}
.field{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:var(--muted)}
.field select{background:var(--surface2);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:9px 12px;font:inherit;font-size:14px;min-width:190px}
.chk{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;cursor:pointer;padding-bottom:9px}
.chk input{accent-color:var(--accent);width:16px;height:16px}
.seedGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.seedCard{cursor:pointer;text-align:left;font:inherit;color:inherit;display:flex;flex-direction:column;gap:8px;transition:border-color .15s,transform .15s;padding:18px}
.seedCard:hover{border-color:var(--accent);transform:translateY(-2px)}
.seedTop{display:flex;justify-content:space-between;align-items:center}
.seedChips{display:flex;flex-wrap:wrap;gap:6px}
.seedOpen{display:inline-flex;align-items:center;gap:6px;color:var(--accent);font-size:13.5px;font-weight:700;margin-top:auto;padding-top:6px}
.overlay{position:fixed;inset:0;background:rgba(5,8,12,.62);display:flex;justify-content:flex-end;z-index:100}
.drawer{width:min(560px,100%);height:100%;overflow-y:auto;background:var(--surface);border-left:1px solid var(--border);padding:26px 24px 32px}
.drawerHead{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;margin-bottom:16px}
.iconBtn{display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:10px;border:1px solid var(--border);background:var(--surface2);color:var(--muted);cursor:pointer;flex:none}
.iconBtn:hover{color:var(--accent);border-color:var(--accent)}
.metaGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:16px 0 20px}
.metaGrid dt{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:2px}
.metaGrid dd{margin:0;font-size:14px;font-weight:600}
.drawerTitle{font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin:20px 0 10px}
.calList{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px}
.calList li{display:flex;gap:8px;align-items:flex-start;font-size:14px}
.calList svg{color:var(--good);flex:none;margin-top:2px}
.edgeNote{display:flex;gap:8px;align-items:flex-start;margin-top:16px;padding:10px 12px;border-radius:10px;border:1px solid rgba(242,193,78,.4);background:rgba(242,193,78,.08);color:var(--warn);font-size:13.5px;line-height:1.5}
.edgeNote svg{flex:none;margin-top:2px}
.drawerFoot{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.sparkCap{margin:6px 0 0}
.pipeHead{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:20px 0 18px}
.stageGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}
.stage{padding:16px;transition:border-color .2s}
.stage.run{border-color:var(--accent)}
.stage.done{border-color:rgba(91,208,140,.45)}
.stageTop{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.stageNum{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;color:var(--muted);letter-spacing:.08em}
.stageStat{display:flex}
.stageStat.ok{color:var(--good)}
.dot{width:9px;height:9px;border-radius:50%;background:var(--accent);animation:pulse 1s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.25}}
.stageMetric{font-size:13px;font-weight:700;color:var(--good);margin:8px 0 0}
.pipeSummary{margin-top:16px;border-color:rgba(91,208,140,.45);font-size:14.5px}
.pipeSummary strong{color:var(--good)}
.evGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin-top:24px}
.evStat{font-size:26px;font-weight:750;color:var(--accent);margin-bottom:6px}
.ev .chip{margin-top:10px}
.whyGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin-top:24px}
.whyIcon{display:inline-flex;color:var(--accent);margin-bottom:10px}
.limits{margin-top:18px}
.limits ul{list-style:none;padding:0;margin:10px 0 0;display:flex;flex-direction:column;gap:12px}
.limits li{font-size:14.5px;color:var(--muted);line-height:1.6;padding-left:16px;position:relative}
.limits li::before{content:'';position:absolute;left:0;top:9px;width:6px;height:6px;border-radius:50%;background:var(--accent)}
.limits strong{color:var(--text)}
.limits h3{display:flex;align-items:center;gap:8px}
.limits h3 svg{color:var(--accent)}
.stepGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;padding-top:8px}
.stepNum{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9px;background:var(--accent-soft);color:var(--accent);font-weight:700;font-size:14px;margin-bottom:12px;border:1px solid rgba(255,138,61,.35)}
.stepGrid p{color:var(--muted);font-size:14.5px;line-height:1.6}
.foot{border-top:1px solid var(--border);margin-top:84px;padding:36px 0 44px}
.footIn{display:flex;flex-direction:column;gap:14px}
@media (max-width:940px){.heroGrid{grid-template-columns:1fr;gap:34px;padding-top:56px;padding-bottom:48px}.builderGrid{grid-template-columns:1fr}.quoteCard{position:static}}
@media (max-width:760px){.nav{display:none}.hdrIn{gap:12px}}
`;

/* ---------- app ---------- */
export default function App() {
  const [familyId, setFamilyId] = useState('kc');
  const [seedCount, setSeedCount] = useState(800);
  const [regionIds, setRegionIds] = useState<string[]>(['se', 'ea', 'na', 'la']);
  const [amp, setAmp] = useState<Record<AmpKey, boolean>>({ corrective: true, contact: true, worlds: false });
  const [formatIds, setFormatIds] = useState<string[]>(['LeRobot v2.1', 'RDT-2 UMI spec']);
  const [placed, setPlaced] = useState(false);
  const [orderRef] = useState(() => 'GF-' + (2400 + Math.floor(Math.random() * 99)));

  const [regionFilter, setRegionFilter] = useState('all');
  const [minQa, setMinQa] = useState(80);
  const [edgeOnly, setEdgeOnly] = useState(false);
  const [selected, setSelected] = useState<Seed | null>(null);
  const [bundle, setBundle] = useState<string[]>([]);
  const [bundleMsg, setBundleMsg] = useState('');

  const [stageDone, setStageDone] = useState(0);
  const [running, setRunning] = useState(false);

  const quote = useMemo(() => {
    const fam = TASK_FAMILIES.find((f) => f.id === familyId) || TASK_FAMILIES[0];
    const hours = (seedCount * fam.avgMin) / 60;
    const multiplier = 12 + (amp.corrective ? 8 : 0) + (amp.contact ? 10 : 0) + (amp.worlds ? 6 : 0);
    const amplified = seedCount * multiplier;
    const collectors = REGIONS.filter((r) => regionIds.includes(r.id)).reduce((s, r) => s + r.collectors, 0);
    const households = Math.min(seedCount, Math.max(1, collectors * 3));
    const discount = seedCount >= 1000 ? 0.2 : seedCount >= 500 ? 0.14 : seedCount >= 250 ? 0.08 : 0;
    const gross = seedCount * fam.seedPrice;
    const fee = 2400;
    const total = gross * (1 - discount) + fee;
    const weeks = Math.max(3, Math.ceil(seedCount / Math.max(1, collectors * 9))) + 2;
    const diversity = regionIds.length / REGIONS.length;
    return { fam, hours, multiplier, amplified, collectors, households, discount, gross, fee, total, weeks, diversity };
  }, [familyId, seedCount, regionIds, amp]);

  const visibleSeeds = useMemo(
    () => SEEDS.filter((s) => (regionFilter === 'all' || s.regionKey === regionFilter) && s.qa >= minQa && (!edgeOnly || !!s.edge)),
    [regionFilter, minQa, edgeOnly]
  );

  useEffect(() => {
    if (!running) return;
    if (stageDone >= PIPELINE_STAGES.length) { setRunning(false); return; }
    const t = setTimeout(() => setStageDone((d) => d + 1), 900);
    return () => clearTimeout(t);
  }, [running, stageDone]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [selected]);

  const heroSeed = SEEDS[1];
  const canOrder = regionIds.length > 0 && formatIds.length > 0;

  return (
    <>
      <style>{css}</style>

      <header className='hdr'>
        <div className='wrap hdrIn'>
          <a href='#top' className='brand' aria-label='GripData Foundry — home'>
            <span className='brandMark'><Logo size={26} /></span>
            <span className='brandTxt'>
              <span className='brandName'>GripData Foundry</span>
              <span className='brandTag'>Seed demos for robot foundation models</span>
            </span>
          </a>
          <nav className='nav' aria-label='Sections'>
            <a href='#configure'>Configure</a>
            <a href='#seeds'>Seed library</a>
            <a href='#pipeline'>QA pipeline</a>
            <a href='#evidence'>Evidence</a>
          </nav>
          <a href='#configure' className='btn btnPrimary btnSmall'>Start an order</a>
        </div>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section className='hero' id='top'>
          <div className='wrap heroGrid'>
            <div>
              <span className='chip chipOn'><Depth size={14} /> UMI rigs · RGBD + scene scans · cross-embodiment formats</span>
              <h1>Demonstration data, ordered like compute.</h1>
              <p className='lead'>GripData Foundry crowd-collects curated seed demonstrations on standardized UMI rigs — RGBD-captured, protocol-enforced, QA-scored, and delivered in cross-embodiment-aligned formats your VLA can co-train on today and amplify tomorrow.</p>
              <div className='ctaRow'>
                <a href='#configure' data-cta='configure-seed-order' className='btn btnPrimary'>Configure a seed order <ArrowRight size={17} /></a>
                <a href='#seeds' className='btn btnGhost'>Browse the seed library</a>
              </div>
              <div className='statRow'>
                <div><strong>10,400</strong><span>seed demos minted</span></div>
                <div><strong>38</strong><span>countries · 331 rigs active</span></div>
                <div><strong>15</strong><span>embodiment formats</span></div>
              </div>
            </div>
            <div className='card heroCard'>
              <div className='heroCardTop'>
                <span className='chip'>LIVE SEED</span>
                <span className='qaBadge'>QA {heroSeed.qa}</span>
              </div>
              <div className='seedId'>{heroSeed.id}</div>
              <div className='seedTask'>{heroSeed.task}</div>
              <div className='seedMeta'>{heroSeed.place} · {heroSeed.household} · {dur(heroSeed.durationSec)} · {heroSeed.objects} objects</div>
              <Spark data={heroSeed.spark} />
              <div className='heroChips'>
                <span className='chip chipOn'><Depth size={12} /> RGBD</span>
                <span className='chip chipOn'><Globe size={12} /> Scene scan</span>
                <span className='chip'>LeRobot v2.1</span>
                <span className='chip'>RDT-2 UMI</span>
              </div>
              <p className='ampNote'><SparkStar size={14} /> 1 seed → {quote.multiplier} amplified trajectories via a WANDA-style engine — the substrate ships with the demo.</p>
            </div>
          </div>
        </section>

        {/* ---------- how it works ---------- */}
        <section className='wrap' aria-label='How it works'>
          <div className='stepGrid'>
            {STEPS.map((s, i) => (
              <div className='card' key={s.title}>
                <span className='stepNum' aria-hidden='true'>{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- order builder ---------- */}
        <section id='configure' className='wrap sec'>
          <span className='eyebrow'>Order builder</span>
          <h2>Configure a data order</h2>
          <p className='lead'>Pick a task family, a seed count, and the regions that match your generalization targets. The foundry handles rigs, collectors, protocol, and QA — you receive training-ready seeds.</p>
          <div className='builderGrid'>
            <div className='stack'>
              <div className='card'>
                <h3 className='cardTitle'>Task family</h3>
                <div className='famGrid' role='group' aria-label='Task family'>
                  {TASK_FAMILIES.map((f) => (
                    <button key={f.id} type='button' className={'famBtn' + (familyId === f.id ? ' famOn' : '')} aria-pressed={familyId === f.id} onClick={() => setFamilyId(f.id)}>
                      <span className='famName'>{f.name}</span>
                      <span className='famDesc'>{f.desc}</span>
                      <span className='famPrice'>{money(f.seedPrice)} / seed</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className='card'>
                <label htmlFor='seedCount' className='cardTitle'>Seed count <span className='val'>{nf.format(seedCount)} seeds</span></label>
                <input id='seedCount' type='range' min={100} max={2000} step={50} value={seedCount} onChange={(e) => setSeedCount(Number(e.target.value))} className='range' />
                <div className='quickRow'>
                  {[250, 500, 1000, 2000].map((n) => (
                    <button key={n} type='button' className={'btn btnGhost btnSmall' + (seedCount === n ? ' on' : '')} onClick={() => setSeedCount(n)}>{nf.format(n)}</button>
                  ))}
                </div>
              </div>

              <div className='card'>
                <div className='cardTitleRow'>
                  <h3 className='cardTitle' style={{ margin: 0 }}>Collection regions</h3>
                  <span className='mutedSm'>Diversity index {(quote.diversity * 100).toFixed(0)}%</span>
                </div>
                <div className='chipRow' role='group' aria-label='Collection regions'>
                  {REGIONS.map((r) => (
                    <button key={r.id} type='button' className={'chip chipBtn' + (regionIds.includes(r.id) ? ' chipOn' : '')} aria-pressed={regionIds.includes(r.id)} onClick={() => setRegionIds(toggle(regionIds, r.id))}>
                      {r.name} · {r.collectors} rigs
                    </button>
                  ))}
                </div>
                <div className='meter' aria-hidden='true'><div style={{ width: `${quote.diversity * 100}%` }} /></div>
                <p className='mutedSm'>
                  {regionIds.length === 0
                    ? 'Select at least one region to price the order.'
                    : `${quote.collectors} active rigs across ${regionIds.length} regions · ≈${nf.format(quote.households)} distinct households`}
                </p>
              </div>

              <div className='card'>
                <h3 className='cardTitle'>Amplification substrate</h3>
                <p className='mutedSm'>Every seed ships with RGBD frames and a scene scan. Choose which WANDA-style multiplications to quote for your engine.</p>
                <div className='optList'>
                  {AMP_OPTS.map((o) => (
                    <label key={o.id} className={'opt' + (amp[o.id] ? ' optOn' : '')}>
                      <input type='checkbox' checked={amp[o.id]} onChange={() => setAmp((a) => { const n = { ...a }; n[o.id] = !a[o.id]; return n; })} />
                      <span className='optBody'>
                        <span className='optName'>{o.name}<em className='optTag'>+{o.gain}×</em></span>
                        <span className='optDesc'>{o.desc}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <h3 className='cardTitle' style={{ marginTop: 18 }}>Delivery formats</h3>
                <div className='fmtRow'>
                  {FORMATS.map((f) => (
                    <label key={f} className={'chip chipBtn chipLbl' + (formatIds.includes(f) ? ' chipOn' : '')}>
                      <input type='checkbox' checked={formatIds.includes(f)} onChange={() => setFormatIds((prev) => toggle(prev, f))} />
                      {f}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <aside className='quoteCard card' aria-label='Order quote'>
              {placed ? (
                <>
                  <span className='chip chipOn'><Check size={14} /> Order requested</span>
                  <h3 className='qTitle' style={{ marginTop: 12 }}>Ref {orderRef}</h3>
                  <p style={{ fontSize: 16, lineHeight: 1.6 }}>
                    {nf.format(seedCount)} {quote.fam.name.toLowerCase()} seeds across {regionIds.length} regions — ≈{nf.format(quote.amplified)} amplified trajectories, delivered in {quote.weeks} weeks.
                  </p>
                  <p className='mutedSm'>Next: a foundry engineer sends your protocol spec, rig allocation, and collector onboarding plan. Rights, consent, and licensing paperwork is included with every order.</p>
                  <button type='button' className='btn btnGhost wide' onClick={() => setPlaced(false)}>Configure another order</button>
                </>
              ) : (
                <>
                  <h3 className='qTitle'>Order summary</h3>
                  <dl className='qList'>
                    <div><dt>Task family</dt><dd>{quote.fam.name}</dd></div>
                    <div><dt>Seeds</dt><dd>{nf.format(seedCount)} · ≈{nf.format(Math.round(quote.hours))} capture hrs</dd></div>
                    <div><dt>Regions</dt><dd>{regionIds.length} of {REGIONS.length} · {quote.collectors} rigs</dd></div>
                    <div><dt>Amplified trajectories</dt><dd>{nf.format(quote.amplified)} (×{quote.multiplier})</dd></div>
                    <div><dt>Delivery</dt><dd>{formatIds.length ? formatIds.join(' · ') : '—'}</dd></div>
                  </dl>
                  <div className='qPrice'>
                    <div className='qLine'><span>Seeds subtotal</span><span>{money(quote.gross)}</span></div>
                    {quote.discount > 0 && (
                      <div className='qLine good'><span>Volume discount ({(quote.discount * 100).toFixed(0)}%)</span><span>−{money(quote.gross * quote.discount)}</span></div>
                    )}
                    <div className='qLine'><span>QA & calibration pipeline</span><span>{money(quote.fee)}</span></div>
                    <div className='qLine qTotal'><span>Total</span><span>{money(quote.total)}</span></div>
                    <div className='qLine mutedSm'><span>{money(quote.total / seedCount)} / seed</span><span>{money(quote.total / quote.amplified)} / amplified trajectory</span></div>
                  </div>
                  <p className='eta'><Gauge size={15} /> ETA {quote.weeks} weeks — collection, QA, and delivery</p>
                  <button type='button' className='btn btnPrimary wide' disabled={!canOrder} onClick={() => setPlaced(true)}>Request this order</button>
                  <p className='mutedSm center' style={{ marginTop: 10 }}>
                    {canOrder ? 'No commitment — a foundry engineer replies within 1 business day.' : 'Select at least one region and one delivery format.'}
                  </p>
                </>
              )}
            </aside>
          </div>
        </section>

        {/* ---------- seed library ---------- */}
        <section id='seeds' className='wrap sec'>
          <span className='eyebrow'>Seed library</span>
          <h2>Every seed, fully specified</h2>
          <p className='lead'>A live slice of the foundry catalog. Filter it, open any seed, and read the calibration metadata your policy-side bridging needs.</p>
          <div className='filterRow'>
            <label className='field'>
              <span>Region</span>
              <select value={regionFilter} onChange={(e) => setRegionFilter(e.target.value)}>
                <option value='all'>All regions</option>
                {REGIONS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </label>
            <label className='field'>
              <span>Min QA score: {minQa}</span>
              <input type='range' min={80} max={100} value={minQa} onChange={(e) => setMinQa(Number(e.target.value))} className='range' style={{ width: 180, margin: 0 }} />
            </label>
            <label className='chk'>
              <input type='checkbox' checked={edgeOnly} onChange={(e) => setEdgeOnly(e.target.checked)} />
              Rare edge cases only
            </label>
            <span className='mutedSm' style={{ paddingBottom: 9 }}>{visibleSeeds.length} of {SEEDS.length} seeds</span>
            {bundle.length > 0 && <span className='chip chipOn' style={{ marginBottom: 6 }}><Check size={13} /> Bundle: {bundle.length} seeds</span>}
          </div>
          <div className='seedGrid'>
            {visibleSeeds.map((s) => (
              <button type='button' key={s.id} className='card seedCard' onClick={() => setSelected(s)} aria-label={`Open specification for seed ${s.id}`}>
                <div className='seedTop'>
                  <span className='seedId'>{s.id}</span>
                  <span className='qaBadge'>QA {s.qa}</span>
                </div>
                <div className='seedTask'>{s.task}</div>
                <div className='seedMeta'>{s.place} · {dur(s.durationSec)} · {s.objects} objects</div>
                <Spark data={s.spark} h={40} />
                <div className='seedChips'>
                  <span className='chip'><Depth size={12} /> RGBD</span>
                  <span className='chip'><Globe size={12} /> scan</span>
                  {s.edge && <span className='chip chipWarn'>edge</span>}
                </div>
                <span className='seedOpen'>View spec <ArrowRight size={14} /></span>
              </button>
            ))}
          </div>
        </section>

        {/* ---------- QA pipeline ---------- */}
        <section id='pipeline' className='wrap sec'>
          <span className='eyebrow'>QA line</span>
          <h2>Every seed passes the foundry QA line</h2>
          <p className='lead'>Curation is load-bearing, not a nice-to-have: harmonizing heterogeneous multi-source data is what lets a policy absorb it at scale. The same five gates run on every order before a single trajectory ships.</p>
          <div className='pipeHead'>
            <button type='button' className='btn btnPrimary' disabled={running} onClick={() => { setStageDone(0); setRunning(true); }}>
              <Play size={15} /> {stageDone === PIPELINE_STAGES.length ? 'Run QA pass again' : 'Run QA pass on 1,000 seeds'}
            </button>
            {stageDone === PIPELINE_STAGES.length && !running && (
              <button type='button' className='btn btnGhost' onClick={() => setStageDone(0)}>Reset</button>
            )}
          </div>
          <div className='stageGrid'>
            {PIPELINE_STAGES.map((st, i) => {
              const status = i < stageDone ? 'done' : running && i === stageDone ? 'run' : 'idle';
              return (
                <div key={st.name} className={'card stage ' + status}>
                  <div className='stageTop'>
                    <span className='stageNum' aria-hidden='true'>{String(i + 1).padStart(2, '0')}</span>
                    {status === 'done' && <span className='stageStat ok'><Check size={14} /></span>}
                    {status === 'run' && <span className='stageStat'><span className='dot' aria-hidden='true' /></span>}
                  </div>
                  <h3>{st.name}</h3>
                  <p className='mutedSm'>{st.detail}</p>
                  {status === 'done' && <p className='stageMetric'>{st.metric}</p>}
                </div>
              );
            })}
          </div>
          {stageDone === PIPELINE_STAGES.length && (
            <div className='card pipeSummary' role='status'>
              <strong>1,000 seeds processed</strong> · 969 passed · 31 quarantined · mean clip score 91.4 · calibration drift p95 0.7mm
            </div>
          )}
        </section>

        {/* ---------- evidence ---------- */}
        <section id='evidence' className='wrap sec'>
          <span className='eyebrow'>Evidence</span>
          <h2>Why the market pays for seeds</h2>
          <p className='lead'>The foundry's economics ride on results from the frontier labs — co-training gains, rig cost curves, and industrial-scale cross-embodiment conversion.</p>
          <div className='evGrid'>
            {EVIDENCE.map((e) => (
              <div className='card ev' key={e.title}>
                <div className='evStat'>{e.stat}</div>
                <h3>{e.title}</h3>
                <p className='mutedSm'>{e.detail}</p>
                <span className='chip'>{e.source}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- counter-thesis ---------- */}
        <section className='wrap sec' aria-label='Why we sell seeds, not hours'>
          <span className='eyebrow'>Our counter-thesis, answered</span>
          <h2>Why we sell seeds, not hours</h2>
          <p className='lead'>Synthetic amplification is the strongest argument against collecting more raw demonstrations. We built the foundry around it rather than against it.</p>
          <div className='whyGrid'>
            {WHY.map((w) => (
              <div className='card' key={w.title}>
                <span className='whyIcon'>{w.icon}</span>
                <h3>{w.title}</h3>
                <p className='mutedSm'>{w.body}</p>
              </div>
            ))}
          </div>
          <div className='card limits'>
            <h3><Shield size={16} /> What we will not claim</h3>
            <ul>
              <li><strong>Embodiment-agnostic is not gap-free.</strong> HoMMI shows egocentric sensing widens the human–robot gap in both observation and action space. We ship the calibration and hand-eye metadata that bridging requires — and do not promise zero-shot transfer to high-precision, high-torque, or whole-body tasks.</li>
              <li><strong>Marginal utility is only partially answered.</strong> EgoMimic's favorable scaling is measured at the hour scale; whether the 10,001st hour of UMI data still beats the 10,000th is untested.</li>
              <li><strong>If amplification engines mature</strong> to need only a handful of seeds per task family, our moat shifts to protocol quality, diversity guarantees, rights and consent management, and curation — not hours.</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className='foot'>
        <div className='wrap footIn'>
          <div className='brand'>
            <span className='brandMark'><Logo size={24} /></span>
            <span className='brandTxt'>
              <span className='brandName'>GripData Foundry</span>
              <span className='brandTag'>Crowd-collected seed demonstrations on standardized UMI rigs</span>
            </span>
          </div>
          <p className='mutedSm' style={{ maxWidth: 680 }}>RGBD-captured, protocol-enforced, QA-scored seed demonstrations delivered cross-embodiment-aligned with full calibration metadata — ready for EgoMimic-style co-training and WANDA-style amplification. Interactive prototype; all figures are illustrative.</p>
        </div>
      </footer>

      {/* ---------- seed drawer ---------- */}
      {selected ? (
        <div className='overlay' role='presentation' onClick={() => setSelected(null)}>
          <div
            className='drawer'
            role='dialog'
            aria-modal='true'
            aria-label={`Seed ${selected.id} specification`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className='drawerHead'>
              <div>
                <div className='seedId'>{selected.id}</div>
                <div className='seedTask'>{selected.task}</div>
              </div>
              <button type='button' className='iconBtn' aria-label='Close specification' autoFocus onClick={() => setSelected(null)}><X size={18} /></button>
            </div>
            <Spark data={selected.spark} h={72} />
            <p className='mutedSm sparkCap'>Gripper aperture across the trajectory — approach, grasp, transfer, place, release.</p>
            <dl className='metaGrid'>
              <div><dt>Scene</dt><dd>{selected.place}</dd></div>
              <div><dt>Household</dt><dd>{selected.household}</dd></div>
              <div><dt>Duration</dt><dd>{dur(selected.durationSec)}</dd></div>
              <div><dt>Objects</dt><dd>{selected.objects}</dd></div>
              <div><dt>Lighting</dt><dd>{selected.lighting}</dd></div>
              <div><dt>Gripper</dt><dd>{selected.gripper}</dd></div>
            </dl>
            <h4 className='drawerTitle'>Calibration metadata — ships with every seed</h4>
            <ul className='calList'>
              <li><Check size={14} /> Hand-eye extrinsics verified — drift {selected.driftMm}mm this session</li>
              <li><Check size={14} /> AprilTag board re-verified pre-session</li>
              <li><Check size={14} /> IMU–camera sync offset {selected.syncMs}ms</li>
              <li><Check size={14} /> RGBD stream plus full scene scan included</li>
            </ul>
            <h4 className='drawerTitle'>Delivery formats</h4>
            <div className='chipRow'>
              {selected.formats.map((f) => <span key={f} className='chip chipOn'>{f}</span>)}
            </div>
            {selected.edge && (
              <p className='edgeNote'><Shield size={14} /> Edge case captured: {selected.edge} — flagged for rare-case weighting in your training mix.</p>
            )}
            <p className='ampNote'><SparkStar size={14} /> 1 seed → {quote.multiplier} amplified trajectories via your amplification engine, using the included RGBD and scene scan.</p>
            <div className='drawerFoot'>
              <button
                type='button'
                className='btn btnPrimary'
                onClick={() => {
                  if (!bundle.includes(selected.id)) setBundle((b) => [...b, selected.id]);
                  setBundleMsg('Added ' + selected.id + ' — spec sheet queued for your solutions engineer.');
                }}
              >
                <Download size={15} /> Add to evaluation bundle
              </button>
              <button type='button' className='btn btnGhost' onClick={() => setSelected(null)}>Close</button>
            </div>
            {bundleMsg && <p className='mutedSm' role='status' style={{ marginTop: 12 }}>{bundleMsg}</p>}
          </div>
        </div>
      ) : null}
    </>
  );
}
