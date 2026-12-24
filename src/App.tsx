import { useMemo, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { BASE_RATE, CLIPS, FORMATS, TASKS, TIERS } from './data';
import type { Clip } from './data';
import {
  LogoMark, IconArrowRight, IconCheck, IconClipboard, IconClock, IconDepth,
  IconGlobe, IconLayers, IconPlus, IconRig, IconShield, IconSpark, IconTruck, IconX,
} from './icons';

const C = {
  bg: '#0b1015',
  surface: '#111a22',
  surface2: '#152029',
  border: '#233240',
  borderStrong: '#33485c',
  text: '#e8eef4',
  muted: '#a9bac9',
  faint: '#8ea1b3',
  accent: '#f5a524',
  accentSoft: 'rgba(245,165,36,0.14)',
  accentText: '#1c1204',
  teal: '#3dd6b5',
  blue: '#7cb8ff',
};

const font = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

interface QuoteItem { key: number; label: string; seeds: number; hours: number; price: number; fmts: string; }

const STATS = [
  { v: '12,400', l: 'accepted seeds to date' },
  { v: '38', l: 'countries with active collectors' },
  { v: '0.6 px', l: 'median hand-eye reprojection' },
  { v: '24×', l: 'median synthetic amplification' },
];

const CHECKLIST = [
  'At least 3 distinct object sets per session',
  'No hard shadows across the workspace',
  'Full gripper open-close at clip start',
  'Before and after scene photo per clip',
  'Lens wipe and re-calibration check every 10 demos',
];

const STEPS = [
  { icon: IconRig, n: '01', title: 'Rig kits ship to collectors', body: 'The GD-F2: carbon frame, 85 mm parallel gripper, global-shutter RGBD and an IMU. Hand-eye calibration is baked in at the factory, so rigor survives the postal system.' },
  { icon: IconClipboard, n: '02', title: 'The capture app enforces protocol', body: 'Task scripts and in-app checklists hold the scene, lighting and object diversity your order specifies. Collectors are paid per accepted seed, never per hour.' },
  { icon: IconShield, n: '03', title: 'QA, curation, cross-embodiment alignment', body: 'Calibration verification, outlier filtering, clip-level scoring, and harmonization across representation, motion and behavior — the curation Qwen-RobotManip proved load-bearing, run as a service.' },
  { icon: IconTruck, n: '04', title: 'Delivery plus amplification substrate', body: 'LeRobot, RLDS or UMI HDF5 — alongside raw RGBD, scene scans and calibration metadata, so a WANDA-style engine can multiply every seed the day it lands.' },
];

const EVIDENCE = [
  { src: 'EgoMimic, 2025', stat: '128 vs 74', text: 'Two hours of robot demos plus one hour of human demos beat three hours robot-only on Object-in-Bowl; removing the hand data cost 47% of task score.' },
  { src: 'RDT2, 2025', stat: '10,000+ hrs', text: 'Enhanced, embodiment-agnostic UMI assembled an open demo corpus; a 7B VLA zero-shot generalized to unseen objects, scenes and even platforms.' },
  { src: 'Qwen-RobotManip, 2025', stat: '15 platforms', text: 'Human-to-robot trajectory synthesis across 15 embodiments proves cross-embodiment conversion is industrial-grade — and it consumed external human data to get there.' },
  { src: 'EgoDex, 2025', stat: '829 hrs', text: '194 tabletop tasks with paired 3D hand tracking from a consumer headset: calibration rigor can live in hardware and software, not on-site professionals.' },
  { src: 'Twist2, 2025', stat: '~$250 rig', text: 'A standardized low-cost rig collected 100 demos in 15 minutes at near-100% success — hardware-plus-protocol works at collection time.' },
  { src: 'WANDA, 2025', stat: '1 → many', text: 'Gaussian-splat world reconstruction multiplies each human demo. We do not fight it: every seed ships as the substrate such engines amplify.' },
];

const LIMITS = [
  { t: 'No zero-shot promise for hard embodiments', d: 'HoMMI shows egocentric sensing widens the human-to-robot gap in both observation and action space. We ship the calibration and hand-eye metadata that bridging requires — and bound our claims accordingly.' },
  { t: 'Marginal utility past ~10k hours is untested', d: 'EgoMimic measured favorable scaling at the hour scale. We price per generalization-gain-per-seed rather than volume, so incentives stay aligned whichever way the curve bends.' },
  { t: 'Large labs may still build in-house', d: 'Qwen-RobotManip built its own curation pipeline. Our wedge is mid-size foundation-model teams that do not have one.' },
  { t: 'Crowd calibration at scale is our open bet', d: 'EgoDex and Twist2 suggest hardware-embedded rigor can substitute for on-site supervision; neither replicates a distributed crowd model. Shipping hardware across jurisdictions is real legal work we track, not hand-wave.' },
];

function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <div style={{ maxWidth: 760, marginBottom: 30 }}>
      <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: C.accent, marginBottom: 10 }}>{eyebrow}</div>
      <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(24px, 3.4vw, 32px)', lineHeight: 1.18, letterSpacing: -0.6, fontWeight: 800 }}>{title}</h2>
      <p style={{ margin: 0, color: C.muted, fontSize: 16.5, lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

function Field({ label, hint, htmlFor, children }: { label: string; hint?: string; htmlFor?: string; children: ReactNode }) {
  const labelStyle: CSSProperties = { fontSize: 12.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: C.faint };
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
        {htmlFor ? <label htmlFor={htmlFor} style={labelStyle}>{label}</label> : <span style={labelStyle}>{label}</span>}
        {hint ? <span style={{ fontSize: 12.5, color: '#7c8fa1' }}>{hint}</span> : null}
      </div>
      {children}
    </div>
  );
}

function Pill({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 9px', borderRadius: 999, fontSize: 12, fontWeight: 700, color, border: `1px solid ${color}44`, background: `${color}14`, whiteSpace: 'nowrap' }}>
      {children}
    </span>
  );
}

function RigDiagram() {
  const stroke = '#3a4f61';
  return (
    <svg viewBox='0 0 380 300' role='img' aria-label='Diagram of the GD-F2 handheld capture rig showing the RGBD camera, carbon boom, parallel gripper and handle' style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 18, border: `1px solid ${C.border}` }}>
      <defs>
        <pattern id='gdots' width='18' height='18' patternUnits='userSpaceOnUse'>
          <circle cx='2' cy='2' r='1.1' fill='#2c4152' />
        </pattern>
      </defs>
      <rect x='0' y='0' width='380' height='300' rx='17' fill='#0e161e' />
      <rect x='0' y='0' width='380' height='300' rx='17' fill='url(#gdots)' />
      <text x='20' y='26' fill={C.text} fontSize='13' fontWeight='700' fontFamily={font}>GD-F2 capture rig</text>

      <rect x='28' y='240' width='324' height='7' rx='3.5' fill='#2c4152' />
      <rect x='28' y='247' width='324' height='28' rx='4' fill='#131d26' />

      <ellipse cx='62' cy='238' rx='16' ry='4.5' fill='#3e6d8c' />
      <rect x='104' y='216' width='7' height='24' rx='2.5' fill='#8a6a45' />
      <rect x='99' y='230' width='17' height='10' rx='3' fill='#8a6a45' />
      <rect x='160' y='226' width='54' height='14' rx='5' fill='#5d7d94' />

      <path d='M200 96 L330 224' stroke={C.teal} strokeWidth='1.4' strokeDasharray='2 6' opacity='0.55' fill='none' />
      <path d='M200 96 L272 236' stroke={C.teal} strokeWidth='1.4' strokeDasharray='2 6' opacity='0.55' fill='none' />

      <rect x='126' y='152' width='24' height='80' rx='11' fill='#1c2833' stroke={stroke} />
      <path d='M132 168h12M132 182h12M132 196h12' stroke='#2c4152' strokeWidth='2.5' strokeLinecap='round' />

      <rect x='116' y='120' width='132' height='30' rx='10' fill='#1b2833' stroke={stroke} />
      <rect x='226' y='112' width='16' height='9' rx='2' fill={C.teal} opacity='0.85' />

      <rect x='148' y='66' width='72' height='48' rx='10' fill='#22303c' stroke={stroke} />
      <circle cx='182' cy='90' r='14' fill='#0c1116' stroke={C.blue} strokeWidth='2' />
      <circle cx='182' cy='90' r='6' fill={C.blue} opacity='0.85' />
      <circle cx='158' cy='80' r='2.4' fill={C.teal} />
      <circle cx='158' cy='90' r='2.4' fill={C.teal} />

      <rect x='244' y='120' width='18' height='30' rx='5' fill='#22303c' stroke={stroke} />
      <rect x='262' y='122' width='44' height='10' rx='5' fill={C.accent} />
      <rect x='262' y='138' width='44' height='10' rx='5' fill={C.accent} />
      <rect x='296' y='122' width='10' height='10' rx='3' fill='#1c1204' opacity='0.35' />
      <rect x='296' y='138' width='10' height='10' rx='3' fill='#1c1204' opacity='0.35' />

      <g fontSize='11' fill={C.muted} fontFamily={font}>
        <path d='M150 66 L86 48' stroke='#3a4f61' strokeDasharray='3 4' fill='none' />
        <text x='16' y='44'>Factory-calibrated RGBD</text>
        <path d='M116 130 L106 130' stroke='#3a4f61' strokeDasharray='3 4' fill='none' />
        <text x='16' y='134'>6-DoF wrist pose</text>
        <path d='M126 192 L120 192' stroke='#3a4f61' strokeDasharray='3 4' fill='none' />
        <text x='16' y='196'>Any adult collector</text>
        <path d='M270 120 L270 114' stroke='#3a4f61' strokeDasharray='3 4' fill='none' />
        <text x='246' y='110' fill={C.accent} fontWeight='700'>85 mm parallel gripper</text>
        <path d='M322 228 L300 282' stroke='#3a4f61' strokeDasharray='3 4' fill='none' />
        <text x='210' y='294' fill={C.teal}>RGBD + scene scan per clip</text>
      </g>
    </svg>
  );
}

function ClipThumb({ clip }: { clip: Clip }) {
  const a = `hsl(${clip.hue} 50% 58%)`;
  const b = `hsl(${(clip.hue + 40) % 360} 42% 46%)`;
  return (
    <svg viewBox='0 0 76 58' width='76' height='58' aria-hidden='true' focusable='false' style={{ borderRadius: 10, flexShrink: 0, background: '#0d151d', border: `1px solid ${C.border}` }}>
      <rect x='0' y='44' width='76' height='14' fill='#1a2833' />
      <rect x='0' y='43' width='76' height='2.5' fill='#2c4152' />
      <ellipse cx='20' cy='42' rx='11' ry='3.5' fill={a} />
      <rect x='38' y='32' width='10' height='11' rx='2' fill={b} />
      <path d='M48 35a3.5 3.5 0 0 1 0 6' stroke={b} strokeWidth='2' fill='none' />
      <rect x='59.5' y='26' width='5' height='9' rx='1.5' fill={a} />
      <rect x='56' y='34' width='12' height='9' rx='2.5' fill={a} />
      <path d='M28 43l4-5 4 5z' fill={b} opacity='0.7' />
    </svg>
  );
}

function ClipCard({ clip, selected, onSelect }: { clip: Clip; selected: boolean; onSelect: () => void }) {
  return (
    <button onClick={onSelect} aria-pressed={selected} style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'center', padding: 12, borderRadius: 14, border: `1px solid ${selected ? C.accent : C.border}`, background: selected ? C.accentSoft : C.surface, color: C.text, width: '100%', fontFamily: 'inherit' }}>
      <ClipThumb clip={clip} />
      <div style={{ minWidth: 0, flex: 1 }}>
        <div className='mono' style={{ fontSize: 12.5, color: C.accent, fontWeight: 700 }}>{clip.id}</div>
        <div style={{ fontWeight: 700, fontSize: 14.5, margin: '2px 0 3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{clip.task}</div>
        <div style={{ fontSize: 12.5, color: C.faint, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{clip.location} · {clip.lighting}</div>
        <div style={{ display: 'flex', gap: 8, marginTop: 7, flexWrap: 'wrap', alignItems: 'center' }}>
          <Pill color={C.teal}>QA {clip.qa.toFixed(2)}</Pill>
          <span style={{ fontSize: 12, color: C.faint }}>{clip.duration}</span>
        </div>
      </div>
    </button>
  );
}

function ClipDetail({ clip }: { clip: Clip }) {
  const meta: [string, string][] = [
    ['Location', clip.location],
    ['Household', clip.household],
    ['Lighting', clip.lighting],
    ['Objects', clip.objects],
    ['Depth RMS', clip.depthRms],
    ['Hand-eye reproj', clip.reproj],
    ['Sync drift', clip.sync],
    ['Gripper', clip.gripper],
  ];
  return (
    <aside className='card sticky' style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'start' }}>
        <div style={{ minWidth: 0 }}>
          <div className='mono' style={{ color: C.accent, fontWeight: 700, fontSize: 13 }}>{clip.id}</div>
          <h3 style={{ margin: '4px 0 0', fontSize: 19, fontWeight: 800, letterSpacing: -0.3 }}>{clip.task}</h3>
          <div style={{ color: C.muted, fontSize: 13.5, marginTop: 4 }}>{clip.scene}</div>
        </div>
        <div className='row' style={{ gap: 6 }}>
          <Pill color={C.teal}>QA {clip.qa.toFixed(2)}</Pill>
          <Pill color={C.blue}>{clip.splat === 'ready' ? 'Splat-ready' : 'Partial scan'}</Pill>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        {clip.sub.map((s) => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '8px 0' }}>
            <span style={{ width: 122, fontSize: 13, color: C.faint, flexShrink: 0 }}>{s.label}</span>
            <div style={{ flex: 1, height: 6, borderRadius: 3, background: '#1c2833', overflow: 'hidden' }}>
              <div style={{ width: `${s.v * 100}%`, height: '100%', background: s.v > 0.9 ? C.teal : s.v > 0.8 ? C.accent : '#e0564f', borderRadius: 3 }} />
            </div>
            <span className='mono' style={{ width: 38, textAlign: 'right', fontSize: 12.5 }}>{s.v.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'minmax(0,1.25fr) minmax(0,1fr)', marginTop: 16 }}>
        <div>
          <div style={{ fontSize: 12, color: C.faint, marginBottom: 6 }}>Wrist-pose path (XY, meters)</div>
          <svg viewBox='0 0 200 110' role='img' aria-label={`Wrist trajectory for clip ${clip.id}`} style={{ width: '100%', height: 'auto', display: 'block', background: '#0d141b', borderRadius: 10, border: `1px solid ${C.border}` }}>
            {[22, 44, 66, 88].map((y) => <line key={y} x1='8' x2='192' y1={y} y2={y} stroke='#1a2530' strokeWidth='1' />)}
            {[50, 100, 150].map((x) => <line key={x} y1='8' y2='102' x1={x} x2={x} stroke='#1a2530' strokeWidth='1' />)}
            <path d={clip.path} fill='none' stroke={C.blue} strokeWidth='2.2' strokeLinecap='round' />
            <circle cx={clip.s[0]} cy={clip.s[1]} r='4' fill={C.teal} />
            <circle cx={clip.e[0]} cy={clip.e[1]} r='4' fill={C.accent} />
          </svg>
          <div className='row' style={{ gap: 12, marginTop: 6, fontSize: 11.5, color: C.faint }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: C.teal, display: 'inline-block' }} />start</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: C.accent, display: 'inline-block' }} />end</span>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: C.faint, marginBottom: 6 }}>Gripper state</div>
          <div style={{ display: 'flex', gap: 2.5, alignItems: 'flex-end', height: 46, background: '#0d141b', border: `1px solid ${C.border}`, borderRadius: 10, padding: 8 }}>
            {clip.grip.map((g, i) => (
              <div key={i} style={{ flex: 1, height: g ? '100%' : '32%', background: g ? C.teal : '#2c4152', borderRadius: 2 }} />
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: C.faint, marginTop: 5 }}>closed = high · {clip.grip.filter(Boolean).length} grasp events</div>
        </div>
      </div>

      <div style={{ marginTop: 16, borderTop: `1px solid ${C.border}`, paddingTop: 6 }}>
        {meta.map(([k, v]) => (
          <div key={k} style={{ display: 'flex', gap: 10, padding: '6px 0', fontSize: 13.5, borderBottom: `1px solid ${C.border}` }}>
            <span style={{ width: 118, color: C.faint, flexShrink: 0, fontSize: 13 }}>{k}</span>
            <span style={{ flex: 1, minWidth: 0, lineHeight: 1.45 }}>{v}</span>
          </div>
        ))}
      </div>

      <div className='row' style={{ marginTop: 12 }}>
        {clip.formats.map((f) => <Pill key={f} color={C.muted}>{f}</Pill>)}
      </div>

      <p style={{ margin: '14px 0 0', fontSize: 14, color: C.muted, lineHeight: 1.55, borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>{clip.note}</p>
    </aside>
  );
}

export default function App() {
  const [taskId, setTaskId] = useState('counter');
  const [seeds, setSeeds] = useState(1200);
  const [tierId, setTierId] = useState('diverse');
  const [fmtIds, setFmtIds] = useState<string[]>(['lerobot']);
  const [ampOn, setAmpOn] = useState(true);
  const [ampMult, setAmpMult] = useState(24);
  const [quote, setQuote] = useState<QuoteItem[]>([]);
  const [clipId, setClipId] = useState(CLIPS[0].id);
  const [pilot, setPilot] = useState(false);

  const task = TASKS.find((t) => t.id === taskId) ?? TASKS[0];
  const tier = TIERS.find((t) => t.id === tierId) ?? TIERS[0];

  const calc = useMemo(() => {
    const rawHours = (seeds * task.avgSeconds) / 3600;
    const households = Math.min(1400, Math.max(8, Math.round((seeds * task.hh * tier.hhMult) / 100)));
    const objectSets = Math.max(6, Math.round(households * 1.8));
    const weeks = Math.min(26, Math.ceil(2.5 + seeds / 2200));
    const extraFmts = Math.max(0, fmtIds.length - 1);
    const price = Math.round(seeds * BASE_RATE * task.complexity * tier.mult + extraFmts * seeds * 1.5);
    const amplified = ampOn ? seeds * ampMult : 0;
    return { rawHours, households, objectSets, weeks, price, amplified, perSeed: price / seeds };
  }, [seeds, task, tier, fmtIds, ampOn, ampMult]);

  const clip = CLIPS.find((c) => c.id === clipId) ?? CLIPS[0];
  const quoteTotal = quote.reduce((s, q) => s + q.price, 0);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const toggleFmt = (id: string) => {
    setFmtIds((prev) => {
      if (prev.includes(id)) return prev.length === 1 ? prev : prev.filter((f) => f !== id);
      return [...prev, id];
    });
  };

  const addToQuote = () => {
    setQuote((prev) => [...prev, {
      key: Date.now() + Math.random(),
      label: `${task.label} · ${tier.label} tier`,
      seeds,
      hours: calc.rawHours,
      price: calc.price,
      fmts: fmtIds.map((f) => FORMATS.find((x) => x.id === f)?.label ?? f).join(', '),
    }]);
  };

  const summaryRows = [
    { icon: IconLayers, k: 'Seed demos', v: seeds.toLocaleString() },
    { icon: IconClock, k: 'Raw capture', v: `${calc.rawHours < 10 ? calc.rawHours.toFixed(1) : Math.round(calc.rawHours).toLocaleString()} h` },
    { icon: IconGlobe, k: 'Households', v: `${calc.households.toLocaleString()} · ${tier.countries} countries` },
    { icon: IconDepth, k: 'Object sets', v: calc.objectSets.toLocaleString() },
    { icon: IconTruck, k: 'Delivery', v: `${calc.weeks} weeks` },
  ];

  return (
    <>
      <style>{`
        *{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{margin:0;background:${C.bg}}
        .wrap{max-width:1120px;margin:0 auto;padding:0 20px}
        .card{background:${C.surface};border:1px solid ${C.border};border-radius:16px}
        .sticky{position:sticky;top:84px}
        .mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
        .row{display:flex;flex-wrap:wrap;align-items:center}
        .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:none;border-radius:12px;padding:13px 20px;font-size:15.5px;font-weight:700;cursor:pointer;font-family:inherit;transition:filter .15s}
        .btn:hover{filter:brightness(1.09)}
        .btn.primary{background:${C.accent};color:${C.accentText}}
        .btn.ghost{background:transparent;color:${C.text};border:1px solid ${C.borderStrong}}
        .btn.wide{width:100%}
        .btn.small{padding:8px 14px;font-size:13.5px;border-radius:10px}
        .chip{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1px solid ${C.border};background:${C.surface};color:${C.muted};font-size:13.5px;font-weight:600;cursor:pointer;font-family:inherit}
        .chip:hover{border-color:${C.borderStrong}}
        .chip.on{background:${C.accentSoft};border-color:${C.accent};color:${C.accent}}
        .iconbtn{background:none;border:1px solid ${C.border};border-radius:8px;color:${C.faint};cursor:pointer;padding:6px;display:inline-flex;font-family:inherit}
        .iconbtn:hover{color:${C.text};border-color:${C.borderStrong}}
        .nav-links{display:none;gap:26px;align-items:center;margin-right:8px}
        .nav-links a{color:${C.muted};text-decoration:none;font-size:14.5px}
        .nav-links a:hover{color:${C.text}}
        @media(min-width:880px){.nav-links{display:flex}}
        .grid-hero{display:grid;gap:44px;align-items:center}
        @media(min-width:960px){.grid-hero{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)}}
        .grid-side{display:grid;gap:24px;align-items:start}
        @media(min-width:980px){.grid-side{grid-template-columns:minmax(0,1fr) minmax(0,380px)}}
        .grid-lib{display:grid;gap:24px;align-items:start}
        @media(min-width:1020px){.grid-lib{grid-template-columns:minmax(0,1fr) minmax(0,430px)}}
        .clips{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}
        .cards4{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
        .cards3{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
        .grid2{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
        input[type=range]{width:100%;accent-color:${C.accent}}
      `}</style>

      <div style={{ minHeight: '100vh', background: C.bg, color: C.text, fontFamily: font, fontSize: 16, lineHeight: 1.55 }}>
        <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(11,16,21,0.9)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', borderBottom: `1px solid ${C.border}` }}>
          <div className='wrap' style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 64, flexWrap: 'wrap', padding: '8px 20px' }}>
            <LogoMark size={34} />
            <div style={{ marginRight: 'auto' }}>
              <div style={{ fontWeight: 800, fontSize: 16.5, letterSpacing: -0.2 }}>GripData Foundry</div>
              <div style={{ fontSize: 12, color: C.faint, marginTop: 1 }}>Cross-embodiment demo data, minted to order</div>
            </div>
            <nav className='nav-links' aria-label='Sections'>
              <a href='#library'>Clip library</a>
              <a href='#pipeline'>Pipeline</a>
              <a href='#evidence'>Evidence</a>
            </nav>
            <button className='btn ghost small' onClick={() => scrollTo('builder')}>Order seeds</button>
          </div>
        </header>

        <section style={{ padding: '58px 0 30px', background: `radial-gradient(1100px 480px at 18% -10%, rgba(245,165,36,0.09), transparent 60%), radial-gradient(900px 500px at 92% 0%, rgba(124,184,255,0.07), transparent 55%), ${C.bg}` }}>
          <div className='wrap grid-hero'>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 999, border: `1px solid ${C.borderStrong}`, background: C.surface, color: C.muted, fontSize: 13, marginBottom: 22 }}>
                <IconSpark size={14} style={{ color: C.accent }} /> Training-data supply chain for VLA teams
              </div>
              <h1 style={{ margin: '0 0 16px', fontSize: 'clamp(30px, 4.6vw, 44px)', lineHeight: 1.12, letterSpacing: -1, fontWeight: 800 }}>
                Seed demonstrations for robot foundation models — <span style={{ color: C.accent }}>collected by the crowd, aligned to your embodiment.</span>
              </h1>
              <p style={{ margin: '0 0 26px', color: C.muted, fontSize: 17.5, maxWidth: 620, lineHeight: 1.6 }}>
                Order curated, RGBD-captured manipulation demos the way you order compute: standardized UMI rigs, protocol-enforced diversity, clip-level QA, and delivery in cross-embodiment formats with full calibration metadata. Co-train them directly — then amplify each seed through your synthetic engine.
              </p>
              <div className='row' style={{ gap: 12, marginBottom: 30 }}>
                <button data-cta='hero-configure-order' className='btn primary' onClick={() => scrollTo('builder')} style={{ fontSize: 16.5, padding: '15px 24px' }}>
                  Configure a seed order <IconArrowRight size={17} />
                </button>
                <button className='btn ghost' onClick={() => scrollTo('library')}>Browse the clip library</button>
              </div>
              <div className='row' style={{ gap: 10 }}>
                {STATS.map((s) => (
                  <div key={s.l} style={{ padding: '10px 14px', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, minWidth: 128, flex: '1 1 128px', maxWidth: 230 }}>
                    <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.3 }}>{s.v}</div>
                    <div style={{ fontSize: 12.5, color: C.faint, marginTop: 2, lineHeight: 1.35 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <RigDiagram />
              <div style={{ fontSize: 13, color: C.faint, marginTop: 12, lineHeight: 1.5, textAlign: 'center' }}>
                Every clip ships with RGBD frames, a scene scan, wrist-pose trajectory, gripper state and calibration metadata — an amplifiable substrate, not just a trajectory.
              </div>
            </div>
          </div>
        </section>

        <section id='builder' style={{ padding: '56px 0 8px' }}>
          <div className='wrap'>
            <SectionHead
              eyebrow='Configure'
              title='Order seeds the way you order compute'
              desc='Pick a task family, a diversity tier and your training formats. Every seed ships as an amplifiable substrate: RGBD frames, scene scans, wrist-pose trajectories, gripper state and calibration metadata.'
            />
            <div className='grid-side'>
              <div className='card' style={{ padding: 24 }}>
                <Field label='Task family' hint='sets the base rate and average clip length'>
                  <div className='row'>
                    {TASKS.map((t) => (
                      <button key={t.id} className={`chip ${taskId === t.id ? 'on' : ''}`} onClick={() => setTaskId(t.id)} aria-pressed={taskId === t.id}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize: 13.5, color: C.faint, marginTop: 10, lineHeight: 1.5 }}>{task.blurb} · average clip {Math.round(task.avgSeconds)}s · complexity ×{task.complexity.toFixed(2)}</div>
                </Field>

                <Field label='Seed demos' htmlFor='seeds-range' hint='raw capture hours computed live'>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5 }}>{seeds.toLocaleString()}</span>
                    <span style={{ color: C.faint, fontSize: 14 }}>seeds ≈ {calc.rawHours < 10 ? calc.rawHours.toFixed(1) : Math.round(calc.rawHours).toLocaleString()} h raw capture</span>
                  </div>
                  <input id='seeds-range' type='range' min={250} max={15000} step={50} value={seeds} onChange={(e) => setSeeds(Number(e.target.value))} aria-label='Number of seed demonstrations' />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.faint }}>
                    <span>250</span><span>15,000</span>
                  </div>
                </Field>

                <Field label='Diversity tier' hint='protocol strictness across households'>
                  <div style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
                    {TIERS.map((t) => (
                      <button key={t.id} onClick={() => setTierId(t.id)} aria-pressed={tierId === t.id} style={{ textAlign: 'left', cursor: 'pointer', padding: '12px 14px', borderRadius: 12, border: `1px solid ${tierId === t.id ? C.accent : C.border}`, background: tierId === t.id ? C.accentSoft : C.surface, color: C.text, fontFamily: 'inherit' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15 }}>
                          {tierId === t.id && <IconCheck size={15} style={{ color: C.accent }} />}{t.label}
                        </div>
                        <div style={{ fontSize: 13, color: C.muted, marginTop: 4, lineHeight: 1.45 }}>{t.desc}</div>
                        <div style={{ fontSize: 12.5, color: C.faint, marginTop: 6 }}>×{t.mult.toFixed(2)} base rate</div>
                      </button>
                    ))}
                  </div>
                </Field>

                <Field label='Delivery formats' hint='first included, +$1.50 per seed for each extra'>
                  <div className='row'>
                    {FORMATS.map((f) => {
                      const on = fmtIds.includes(f.id);
                      return (
                        <button key={f.id} className={`chip ${on ? 'on' : ''}`} onClick={() => toggleFmt(f.id)} aria-pressed={on}>
                          {on ? <IconCheck size={14} /> : null}{f.label}
                        </button>
                      );
                    })}
                  </div>
                </Field>

                <Field label='Amplification preview' hint='WANDA-style engines multiply each seed'>
                  <button role='switch' aria-checked={ampOn} onClick={() => setAmpOn(!ampOn)} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', color: C.text, cursor: 'pointer', padding: 0, fontFamily: 'inherit', textAlign: 'left' }}>
                    <span style={{ width: 44, height: 24, borderRadius: 999, background: ampOn ? C.accent : '#2a3a48', position: 'relative', display: 'inline-block', flexShrink: 0, transition: 'background .15s' }}>
                      <span style={{ position: 'absolute', top: 3, left: ampOn ? 23 : 3, width: 18, height: 18, borderRadius: '50%', background: ampOn ? C.accentText : '#8ea1b3' }} />
                    </span>
                    <span style={{ fontSize: 14.5, lineHeight: 1.4 }}>Ship as amplifiable substrate (RGBD + scene scans)</span>
                  </button>
                  {ampOn && (
                    <div style={{ marginTop: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: C.muted, marginBottom: 6 }}>
                        <span>Assumed multiplier</span>
                        <span className='mono' style={{ color: C.text, fontWeight: 700 }}>×{ampMult}</span>
                      </div>
                      <input id='amp-range' type='range' min={8} max={60} step={2} value={ampMult} onChange={(e) => setAmpMult(Number(e.target.value))} aria-label='Synthetic amplification multiplier' />
                      <div style={{ fontSize: 12.5, color: C.faint, marginTop: 6, lineHeight: 1.5 }}>Your engine's yield per seed — we ship the RGBD and geometry it reconstructs worlds from.</div>
                    </div>
                  )}
                </Field>
              </div>

              <aside className='card sticky' style={{ padding: 22 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: C.accent, marginBottom: 4 }}>Live estimate</div>
                <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 14, lineHeight: 1.3 }}>{task.label}</div>
                {summaryRows.map((r) => (
                  <div key={r.k} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', fontSize: 14.5 }}>
                    <r.icon size={16} style={{ color: C.faint, flexShrink: 0 }} />
                    <span style={{ color: C.faint, flex: 1 }}>{r.k}</span>
                    <span style={{ fontWeight: 600, textAlign: 'right' }}>{r.v}</span>
                  </div>
                ))}
                {ampOn && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', marginTop: 8, borderRadius: 10, background: 'rgba(61,214,181,0.08)', border: '1px solid rgba(61,214,181,0.3)' }}>
                    <IconSpark size={16} style={{ color: C.teal, flexShrink: 0 }} />
                    <span style={{ color: C.muted, flex: 1, fontSize: 14 }}>Amplified trajectories</span>
                    <span style={{ fontWeight: 700, color: C.teal }}>{calc.amplified.toLocaleString()}</span>
                  </div>
                )}
                <div style={{ borderTop: `1px solid ${C.border}`, margin: '14px 0' }} />
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ color: C.muted, fontSize: 14.5 }}>Order estimate</span>
                  <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.5 }}>${calc.price.toLocaleString()}</span>
                </div>
                <div style={{ textAlign: 'right', fontSize: 13, color: C.faint, marginBottom: 14 }}>
                  ${calc.perSeed.toFixed(2)} per seed · {fmtIds.length} format{fmtIds.length > 1 ? 's' : ''}
                </div>
                <button className='btn primary wide' onClick={addToQuote}>
                  <IconPlus size={16} /> Add to quote
                </button>
                <div style={{ fontSize: 12.5, color: C.faint, marginTop: 10, lineHeight: 1.5 }}>
                  Illustrative pricing: ${BASE_RATE}/seed × task complexity × diversity tier. Pilots start at 250 seeds.
                </div>
              </aside>
            </div>

            {quote.length > 0 && (
              <div className='card' style={{ marginTop: 24, padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <IconClipboard size={18} style={{ color: C.accent }} />
                  <span style={{ fontWeight: 800, fontSize: 17 }}>Your quote</span>
                  <span style={{ color: C.faint, fontSize: 13.5 }}>{quote.length} line{quote.length > 1 ? 's' : ''}</span>
                </div>
                {quote.map((q) => (
                  <div key={q.key} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', padding: '10px 0', borderTop: `1px solid ${C.border}` }}>
                    <div style={{ flex: '1 1 240px', minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{q.label}</div>
                      <div style={{ fontSize: 13, color: C.faint, lineHeight: 1.45 }}>{q.seeds.toLocaleString()} seeds · {q.hours < 10 ? q.hours.toFixed(1) : Math.round(q.hours).toLocaleString()} h raw · {q.fmts}</div>
                    </div>
                    <div style={{ fontWeight: 700 }}>${q.price.toLocaleString()}</div>
                    <button className='iconbtn' aria-label={`Remove ${q.label} from quote`} onClick={() => setQuote((p) => p.filter((x) => x.key !== q.key))}>
                      <IconX size={15} />
                    </button>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8, paddingTop: 12, borderTop: `1px solid ${C.borderStrong}`, fontWeight: 800, fontSize: 17 }}>
                  <span>Subtotal</span><span>${quoteTotal.toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id='library' style={{ padding: '56px 0' }}>
          <div className='wrap'>
            <SectionHead
              eyebrow='Clip library'
              title='Every seed, QA-scored before it ships'
              desc='A sample of accepted seeds from the counter-clearing corpus. Select any clip to inspect its quality breakdown, calibration metadata and amplification substrate.'
            />
            <div className='grid-lib'>
              <div className='clips'>
                {CLIPS.map((c) => (
                  <ClipCard key={c.id} clip={c} selected={c.id === clipId} onSelect={() => setClipId(c.id)} />
                ))}
              </div>
              <ClipDetail clip={clip} />
            </div>
          </div>
        </section>

        <section id='pipeline' style={{ padding: '56px 0' }}>
          <div className='wrap'>
            <SectionHead
              eyebrow='Pipeline'
              title='From a box on a doorstep to a training-ready corpus'
              desc='Three pieces sold as one product: the rig, the protocol, and the QA-and-delivery pipeline that turns heterogeneous households into harmonized, cross-embodiment data.'
            />
            <div className='cards4'>
              {STEPS.map((s) => (
                <div key={s.n} className='card' style={{ padding: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <span style={{ width: 40, height: 40, borderRadius: 12, background: C.accentSoft, color: C.accent, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <s.icon size={20} />
                    </span>
                    <span className='mono' style={{ color: C.faint, fontSize: 13, fontWeight: 700 }}>{s.n}</span>
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 800, lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ margin: 0, fontSize: 15, color: C.muted, lineHeight: 1.55 }}>{s.body}</p>
                  {s.n === '02' && (
                    <ul style={{ margin: '12px 0 0', padding: 0, listStyle: 'none' }}>
                      {CHECKLIST.map((item) => (
                        <li key={item} style={{ display: 'flex', gap: 8, alignItems: 'start', fontSize: 13, color: C.muted, padding: '4px 0', lineHeight: 1.45 }}>
                          <IconCheck size={14} style={{ color: C.teal, flexShrink: 0, marginTop: 2 }} /> {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id='evidence' style={{ padding: '56px 0' }}>
          <div className='wrap'>
            <SectionHead
              eyebrow='Evidence'
              title='Why this product, why now'
              desc='Six recent results define both the demand for external demo supply and the honest limits of what seed data can do.'
            />
            <div className='cards3'>
              {EVIDENCE.map((e) => (
                <div key={e.src} className='card' style={{ padding: 20 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: C.accent, marginBottom: 8 }}>{e.src}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, marginBottom: 8 }}>{e.stat}</div>
                  <p style={{ margin: 0, fontSize: 15, color: C.muted, lineHeight: 1.55 }}>{e.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section style={{ padding: '8px 0 56px' }}>
          <div className='wrap'>
            <div className='card' style={{ padding: 24 }}>
              <h3 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 800, letterSpacing: -0.4 }}>What we don't claim (and why that's in the contract)</h3>
              <p style={{ margin: '0 0 18px', fontSize: 15, color: C.muted, lineHeight: 1.55, maxWidth: 720 }}>
                A data foundry lives or dies on trust. Here is where the research says our guarantees end.
              </p>
              <div className='grid2'>
                {LIMITS.map((l) => (
                  <div key={l.t} style={{ paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
                    <div style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 6, lineHeight: 1.35 }}>{l.t}</div>
                    <p style={{ margin: 0, fontSize: 15, color: C.muted, lineHeight: 1.55 }}>{l.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section style={{ padding: '8px 0 72px' }}>
          <div className='wrap'>
            <div className='card' style={{ padding: '44px 28px', textAlign: 'center', background: `linear-gradient(180deg, ${C.surface2}, ${C.surface})` }}>
              <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(24px, 3.4vw, 32px)', lineHeight: 1.18, letterSpacing: -0.6, fontWeight: 800 }}>Start with a 500-seed pilot</h2>
              <p style={{ margin: '0 auto 26px', color: C.muted, fontSize: 16.5, lineHeight: 1.6, maxWidth: 560 }}>
                One task family, one diversity tier, two weeks. Measure generalization gain per seed on your own eval before committing to a corpus.
              </p>
              {pilot ? (
                <div style={{ display: 'inline-flex', alignItems: 'start', gap: 12, textAlign: 'left', padding: '16px 18px', borderRadius: 14, border: '1px solid rgba(61,214,181,0.4)', background: 'rgba(61,214,181,0.08)', maxWidth: 540 }}>
                  <IconCheck size={20} style={{ color: C.teal, flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4 }}>Pilot request logged</div>
                    <div style={{ fontSize: 14.5, color: C.muted, lineHeight: 1.55 }}>
                      In the production app this reaches our solutions desk with your configuration attached{quote.length > 0 ? ` (${quote.length} quote line${quote.length > 1 ? 's' : ''}, $${quoteTotal.toLocaleString()})` : ''}. Expect a scoping call within two business days.
                    </div>
                  </div>
                </div>
              ) : (
                <button data-cta='request-pilot' className='btn primary' onClick={() => setPilot(true)} style={{ fontSize: 17, padding: '15px 26px' }}>
                  Request pilot review <IconArrowRight size={18} />
                </button>
              )}
              <div style={{ marginTop: 18, fontSize: 13, color: C.faint }}>
                Typical pilot: 500 seeds · ~16 h raw capture · from $19,000 · LeRobot v2 included
              </div>
            </div>
          </div>
        </section>

        <footer style={{ borderTop: `1px solid ${C.border}`, padding: '28px 0 40px' }}>
          <div className='wrap' style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
            <LogoMark size={26} />
            <div style={{ fontSize: 13.5, color: C.faint, lineHeight: 1.5 }}>
              © 2025 GripData Foundry — demonstration data, minted to order. Prototype: all figures illustrative.
            </div>
            <div style={{ marginLeft: 'auto', fontSize: 13.5, color: C.faint }}>pilot@gripdata.example</div>
          </div>
        </footer>
      </div>
    </>
  );
}
