import React, { useMemo, useState } from 'react';
import { SEED_DEMOS, TASKS, REGIONS, FORMATS, EVIDENCE, LIMITS, PIPELINE } from './data';
import type { SeedDemo } from './data';

const C = {
  ink: '#0F1B2D',
  body: '#3D4C63',
  muted: '#5B6B82',
  line: '#E3E9F1',
  bg: '#F6F8FB',
  teal: '#0E7C66',
  tealDark: '#0A5C4D',
  tealSoft: '#E3F2EE',
  amber: '#B45309',
  amberSoft: '#FDF1DE',
};

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/* ---------- icons ---------- */
const Logo = () => (
  <svg width='34' height='34' viewBox='0 0 34 34' aria-hidden='true' focusable='false'>
    <rect x='1' y='1' width='32' height='32' rx='9' fill={C.teal} />
    <path d='M11 9v7a6 6 0 0 0 12 0V9' stroke='#FFFFFF' strokeWidth='3' fill='none' strokeLinecap='round' />
    <circle cx='17' cy='22' r='2.6' fill='#F4B942' />
  </svg>
);

const IcoBox = () => (
  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
    <path d='M21 8l-9-5-9 5v8l9 5 9-5V8z' /><path d='M3 8l9 5 9-5' /><path d='M12 13v9' />
  </svg>
);
const IcoList = () => (
  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
    <rect x='4' y='3' width='16' height='18' rx='3' /><path d='M8 8h8M8 12h8M8 16h4' />
  </svg>
);
const IcoShield = () => (
  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
    <path d='M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z' /><path d='M9 12l2 2 4-4' />
  </svg>
);
const IcoLayers = () => (
  <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
    <path d='M12 3l9 5-9 5-9-5 9-5z' /><path d='M3 13l9 5 9-5' /><path d='M3 17.5l9 5 9-5' />
  </svg>
);
const IcoCheck = () => (
  <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true' focusable='false'>
    <path d='M4 12.5l5 5L20 6.5' />
  </svg>
);
const STEP_ICONS = [IcoBox, IcoList, IcoShield, IcoLayers];

/* ---------- shared bits ---------- */
const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className='pill'>{children}</span>
);

const SectionHead = ({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) => (
  <div style={{ maxWidth: 720, marginBottom: 30 }}>
    <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.teal, marginBottom: 8 }}>{eyebrow}</div>
    <h2 style={{ fontSize: 30, lineHeight: 1.2, margin: '0 0 10px', fontWeight: 700, color: C.ink }}>{title}</h2>
    {sub ? <p style={{ fontSize: 16.5, lineHeight: 1.55, color: C.body, margin: 0 }}>{sub}</p> : null}
  </div>
);

const CheckRow = ({ checked, onChange, label, hint }: { checked: boolean; onChange: () => void; label: string; hint?: string }) => (
  <label style={{ display: 'flex', alignItems: 'flex-start', gap: 9, cursor: 'pointer', padding: '5px 0' }}>
    <input type='checkbox' checked={checked} onChange={onChange} style={{ marginTop: 3, width: 16, height: 16, accentColor: C.teal, cursor: 'pointer', flexShrink: 0 }} />
    <span>
      <span style={{ fontSize: 15, color: C.ink, fontWeight: 500 }}>{label}</span>
      {hint ? <span style={{ display: 'block', fontSize: 13.5, color: C.muted }}>{hint}</span> : null}
    </span>
  </label>
);

/* ---------- hero seed preview ---------- */
const HERO_PTS: [number, number][] = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24;
  return [24 + 272 * t, 152 - 112 * Math.sin(Math.PI * t)];
});
const heroPath = HERO_PTS.map((p, i) => (i === 0 ? `M${p[0]} ${p[1]}` : `L${p[0]} ${p[1]}`)).join(' ');

const SeedPreview = () => (
  <div style={{ background: '#fff', border: `1px solid ${C.line}`, borderRadius: 16, boxShadow: '0 12px 32px rgba(15,27,45,0.08)', overflow: 'hidden' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderBottom: `1px solid ${C.line}`, flexWrap: 'wrap' }}>
      <span style={{ width: 8, height: 8, borderRadius: 4, background: C.teal, flexShrink: 0 }} />
      <strong style={{ fontSize: 14.5, color: C.ink }}>GF-1042 · Kitchen counter-clearing</strong>
      <span style={{ marginLeft: 'auto', fontSize: 11.5, fontWeight: 700, letterSpacing: '0.06em', background: C.tealSoft, color: C.tealDark, padding: '3px 8px', borderRadius: 6 }}>SEED</span>
    </div>
    <svg viewBox='0 0 320 190' style={{ width: '100%', height: 'auto', display: 'block', background: '#FBFCFE' }} role='img' aria-label='Wrist-pose trajectory of a sample seed demonstration with depth-colored waypoints'>
      {[40, 80, 120, 160].map((y) => (
        <line key={y} x1='12' y1={y} x2='308' y2={y} stroke='#EDF1F7' strokeWidth='1' />
      ))}
      {[80, 160, 240].map((x) => (
        <line key={x} x1={x} y1='16' x2={x} y2='176' stroke='#EDF1F7' strokeWidth='1' />
      ))}
      <path d={heroPath} fill='none' stroke={C.teal} strokeWidth='2.5' strokeLinecap='round' />
      {HERO_PTS.map((p, i) => {
        const deep = Math.sin(i / 24 * Math.PI * 3) > 0.1;
        return <circle key={i} cx={p[0]} cy={p[1]} r={deep ? 4 : 3} fill={deep ? '#F4B942' : C.teal} opacity={0.85} />;
      })}
      <circle cx={HERO_PTS[0][0]} cy={HERO_PTS[0][1]} r='6' fill='none' stroke={C.ink} strokeWidth='2' />
      <text x='34' y='176' fontSize='10' fill={C.muted}>start</text>
      <text x='252' y='176' fontSize='10' fill={C.muted}>place</text>
    </svg>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '12px 16px' }}>
      <Pill>RGBD · 98% coverage</Pill>
      <Pill>calib drift 0.6 mm</Pill>
      <Pill>gripper events 6</Pill>
      <Pill>246 s</Pill>
    </div>
  </div>
);

/* ---------- configurator ---------- */
const Configurator = ({ presetTask, onPresetTask }: { presetTask: string; onPresetTask: (t: string) => void }) => {
  const [task, setTask] = useState(presetTask);
  const [seeds, setSeeds] = useState(500);
  const [regions, setRegions] = useState<string[]>(['North America', 'South Asia', 'Europe']);
  const [formats, setFormats] = useState<string[]>(['LeRobot v2.1', 'OpenX Embodiment']);
  const [scans, setScans] = useState(true);
  const [placed, setPlaced] = useState(false);

  if (presetTask !== task) setTask(presetTask);

  const hours = (seeds * 4.2) / 60;
  const total = seeds * 165 + (scans ? seeds * 45 : 0) + regions.length * 1800;
  const weeks = Math.max(3, Math.ceil(3 + seeds / 300 + regions.length * 0.6));
  const amplified = scans ? seeds * 38 : 0;
  const valid = regions.length > 0 && formats.length > 0;
  const ref = useMemo(() => `GF-Q-${1000 + (seeds % 900)}-${task.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, '')}`, [seeds, task]);

  const toggle = (list: string[], setList: (v: string[]) => void, v: string) =>
    setList(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const Row = ({ k, v, strong }: { k: string; v: string; strong?: boolean }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '5px 0', fontSize: strong ? 15.5 : 14.5, color: strong ? C.ink : C.body }}>
      <span>{k}</span>
      <span style={{ fontWeight: strong ? 700 : 600, color: C.ink, textAlign: 'right' }}>{v}</span>
    </div>
  );

  return (
    <section id='configure' style={{ padding: '64px 0 8px' }}>
      <div className='wrap'>
        <SectionHead
          eyebrow='Order like compute'
          title='Configure a seed order'
          sub='Specify the task family, diversity targets, and delivery formats. Every seed is a 3–5 minute RGBD demonstration on a standardized UMI rig — amplification-ready by default.'
        />
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'stretch' }}>
          <div style={{ flex: '1 1 420px', minWidth: 280, background: '#fff', border: `1px solid ${C.line}`, borderRadius: 16, padding: 24 }}>
            <label htmlFor='task-select' style={{ display: 'block', fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 6 }}>Task family</label>
            <select
              id='task-select'
              value={task}
              onChange={(e) => { setTask(e.target.value); setPlaced(false); }}
              style={{ width: '100%', padding: '10px 12px', fontSize: 15, borderRadius: 10, border: `1px solid ${C.line}`, background: '#fff', color: C.ink, fontFamily: 'inherit' }}
            >
              {TASKS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>

            <div style={{ marginTop: 22 }}>
              <label htmlFor='seed-count' style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 6 }}>
                <span>Seed demonstrations</span>
                <span style={{ color: C.tealDark }}>{seeds} seeds · ≈{hours.toFixed(0)} hrs</span>
              </label>
              <input id='seed-count' type='range' min='50' max='1500' step='25' value={seeds} onChange={(e) => { setSeeds(Number(e.target.value)); setPlaced(false); }} aria-valuetext={`${seeds} seed demonstrations`} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: C.muted, marginTop: 2 }}>
                <span>50</span><span>1,500</span>
              </div>
            </div>

            <div style={{ marginTop: 22 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 4 }}>Scene diversity (regions)</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 2 }}>
                {REGIONS.map((r) => (
                  <CheckRow key={r.name} checked={regions.includes(r.name)} onChange={() => { toggle(regions, setRegions, r.name); setPlaced(false); }} label={r.name} hint={r.note} />
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 4 }}>Delivery formats</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 2 }}>
                {FORMATS.map((f) => (
                  <CheckRow key={f.name} checked={formats.includes(f.name)} onChange={() => { toggle(formats, setFormats, f.name); setPlaced(false); }} label={f.name} hint={f.note} />
                ))}
              </div>
            </div>

            <div style={{ marginTop: 20, paddingTop: 18, borderTop: `1px solid ${C.line}` }}>
              <CheckRow checked={scans} onChange={() => { setScans(!scans); setPlaced(false); }} label='Include RGBD scene scans (amplification-ready)' hint='Gaussian-splat-reconstructable worlds so your engine can multiply each seed.' />
            </div>
          </div>

          <div style={{ flex: '1 1 340px', minWidth: 280, display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: C.ink, borderRadius: 16, padding: 24, color: '#fff', flex: 1, display: 'flex', flexDirection: 'column' }}>
              {!placed ? (
                <>
                  <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8FD6C6', marginBottom: 14 }}>Live quote</div>
                  <Row k='Seeds' v={`${seeds}`} />
                  <Row k='Recorded hours' v={`≈${hours.toFixed(0)} h`} />
                  <Row k='Regions' v={`${regions.length} selected`} />
                  <Row k='Formats' v={`${formats.length} selected`} />
                  <Row k='Scene scans' v={scans ? 'included' : 'not included'} />
                  <div style={{ height: 1, background: 'rgba(255,255,255,0.15)', margin: '10px 0' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                    <span style={{ fontSize: 15, color: '#C9D4E4' }}>Estimate</span>
                    <span style={{ fontSize: 30, fontWeight: 800 }}>${total.toLocaleString('en-US')}</span>
                  </div>
                  <Row k='First delivery' v={`~${weeks} weeks`} />
                  {scans ? (
                    <div style={{ marginTop: 10, background: 'rgba(14,124,102,0.28)', border: '1px solid rgba(143,214,198,0.4)', borderRadius: 10, padding: '10px 12px', fontSize: 14, color: '#D9F2EC', lineHeight: 1.45 }}>
                      Amplification-ready: ≈{amplified.toLocaleString('en-US')} synthetic trajectories reachable from these seeds via a WANDA-style engine on your side.
                    </div>
                  ) : null}
                  <div style={{ marginTop: 'auto', paddingTop: 18 }}>
                    <button className='btn btn-primary' data-cta='request-quote' style={{ width: '100%' }} disabled={!valid} onClick={() => setPlaced(true)}>
                      {valid ? 'Request quote' : 'Pick a region and a format'}
                    </button>
                    <p style={{ fontSize: 13, color: '#9FB0C6', margin: '10px 0 0', lineHeight: 1.5 }}>
                      Priced on generalization gain per seed — not raw hours. A foundry engineer replies within 1 business day with a protocol draft.
                    </p>
                  </div>
                </>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ width: 42, height: 42, borderRadius: 21, background: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', marginBottom: 14 }}>
                    <IcoCheck />
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: 21, color: '#fff' }}>Quote requested</h3>
                  <p style={{ margin: '0 0 14px', fontSize: 14.5, color: '#C9D4E4', lineHeight: 1.5 }}>Reference <strong style={{ color: '#fff' }}>{ref}</strong></p>
                  <div style={{ fontSize: 14.5, color: '#C9D4E4', lineHeight: 1.7 }}>
                    {seeds} seeds · {task}<br />
                    {regions.join(', ')}<br />
                    {formats.join(', ')}<br />
                    {scans ? 'RGBD scene scans included' : 'Trajectories only'} · ~{weeks} weeks
                  </div>
                  <div style={{ marginTop: 'auto', paddingTop: 18 }}>
                    <button className='btn btn-ghost' style={{ width: '100%' }} onClick={() => setPlaced(false)}>Edit order</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- pipeline ---------- */
const Pipeline = () => (
  <section id='pipeline' style={{ padding: '64px 0 8px' }}>
    <div className='wrap'>
      <SectionHead eyebrow='How the foundry works' title='Rig, protocol, curation, delivery' sub='Three pieces sold as one product: capture rigs, a guided capture app with enforced task scripts, and a QA-to-delivery pipeline that harmonizes everything into cross-embodiment training data.' />
      <div className='cardgrid'>
        {PIPELINE.map((s, i) => {
          const Ico = STEP_ICONS[i];
          return (
            <div key={s.n} style={{ background: '#fff', border: `1px solid ${C.line}`, borderRadius: 14, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ width: 38, height: 38, borderRadius: 10, background: C.tealSoft, color: C.tealDark, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ico /></span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: C.muted, letterSpacing: '0.06em' }}>{s.n}</span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: 17.5, color: C.ink }}>{s.title}</h3>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: C.body }}>{s.body}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

/* ---------- demo library ---------- */
const qualityColor = (q: number) => (q >= 90 ? C.teal : q >= 85 ? '#3E8E2F' : C.amber);

const DemoLibrary = ({ onOrderTask }: { onOrderTask: (t: string) => void }) => {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState<string | null>('GF-1042');
  const tasks = ['All', ...TASKS];
  const list = filter === 'All' ? SEED_DEMOS : SEED_DEMOS.filter((d) => d.task === filter);

  return (
    <section id='library' style={{ padding: '64px 0 8px' }}>
      <div className='wrap'>
        <SectionHead eyebrow='Seed library' title='Browse live seed demonstrations' sub='A sample of the corpus: every seed ships with depth coverage, calibration drift, gripper telemetry, and consent status. Click a card for trajectory detail.' />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }} role='group' aria-label='Filter seeds by task'>
          {tasks.map((t) => (
            <button
              key={t}
              className='btn btn-sm'
              onClick={() => setFilter(t)}
              aria-pressed={filter === t}
              style={filter === t ? { background: C.teal, color: '#fff' } : undefined}
            >
              {t}
            </button>
          ))}
        </div>
        <div className='cardgrid'>
          {list.map((d: SeedDemo) => {
            const isOpen = open === d.id;
            return (
              <div key={d.id} style={{ background: '#fff', border: `1px solid ${isOpen ? C.teal : C.line}`, borderRadius: 14, padding: 18, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 13.5, color: C.muted }}>{d.id}</strong>
                  <span style={{ marginLeft: 'auto', fontSize: 13, fontWeight: 700, color: qualityColor(d.quality) }}>Q {d.quality}</span>
                </div>
                <h3 style={{ margin: '0 0 2px', fontSize: 16.5, color: C.ink, lineHeight: 1.3 }}>{d.task}</h3>
                <div style={{ fontSize: 14, color: C.muted, marginBottom: 10 }}>{d.scene}</div>
                <div style={{ height: 6, borderRadius: 3, background: '#EDF1F7', overflow: 'hidden', marginBottom: 10 }}>
                  <div style={{ width: `${d.quality}%`, height: '100%', background: qualityColor(d.quality) }} />
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                  <Pill>{(d.durationSec / 60).toFixed(1)} min</Pill>
                  <Pill>clutter: {d.clutter}</Pill>
                  <Pill>{d.lighting}</Pill>
                </div>
                <button className='btn btn-sm' style={{ alignSelf: 'flex-start' }} onClick={() => setOpen(isOpen ? null : d.id)} aria-expanded={isOpen}>
                  {isOpen ? 'Hide seed detail' : 'View seed detail'}
                </button>
                {isOpen ? (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.line}`, fontSize: 14, color: C.body, lineHeight: 1.7 }}>
                    <div>Waypoints: <strong style={{ color: C.ink }}>{d.waypoints.toLocaleString('en-US')}</strong> · Gripper events: <strong style={{ color: C.ink }}>{d.gripperEvents}</strong></div>
                    <div>Depth coverage: <strong style={{ color: C.ink }}>{d.depthCoverage}%</strong> · Calib drift: <strong style={{ color: C.ink }}>{d.calibDriftMm} mm</strong></div>
                    <div>Amplification potential: <strong style={{ color: C.ink }}>{d.amplification}/100</strong></div>
                    <div>Formats: {d.formats.join(', ')}</div>
                    <div>Rights: {d.consent}</div>
                    <button className='btn btn-sm' style={{ marginTop: 10 }} onClick={() => { onOrderTask(d.task); scrollTo('configure'); }}>
                      Order this task family →
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ---------- amplification simulator ---------- */
const seededRand = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

const BASE_PTS: [number, number][] = Array.from({ length: 22 }, (_, i) => {
  const t = i / 21;
  return [26 + 268 * t, 156 - 116 * Math.sin(Math.PI * t) * (0.86 + 0.14 * Math.sin(t * 8.5))];
});

const Amplifier = () => {
  const [mult, setMult] = useState(24);
  const shown = Math.min(mult, 44);
  const paths = useMemo(() => {
    const out: string[] = [];
    for (let k = 0; k < shown; k++) {
      const r = seededRand(k * 977 + 41);
      const spread = 8 + k * 0.55;
      const pts = BASE_PTS.map((p) => [p[0] + (r() - 0.5) * spread * 2, p[1] + (r() - 0.5) * spread * 1.6] as [number, number]);
      out.push(pts.map((p, i) => (i === 0 ? `M${p[0].toFixed(1)} ${p[1].toFixed(1)}` : `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`)).join(' '));
    }
    return out;
  }, [shown]);
  const baseD = BASE_PTS.map((p, i) => (i === 0 ? `M${p[0]} ${p[1]}` : `L${p[0]} ${p[1]}`)).join(' ');

  const Stat = ({ v, l }: { v: string; l: string }) => (
    <div style={{ flex: '1 1 130px', background: '#fff', border: `1px solid ${C.line}`, borderRadius: 12, padding: '12px 14px' }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: C.tealDark }}>{v}</div>
      <div style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.4 }}>{l}</div>
    </div>
  );

  return (
    <section id='amplify' style={{ padding: '64px 0 8px' }}>
      <div className='wrap'>
        <SectionHead eyebrow='Seed → substrate' title='One seed, multiplied on your side' sub='Because every demo ships with RGBD and a scene scan, a WANDA-style engine can reconstruct the world, rearrange contact-rich segments, and expand corrective states. Drag the multiplier to see what one seed becomes.' />
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'stretch' }}>
          <div style={{ flex: '1 1 380px', minWidth: 280 }}>
            <label htmlFor='mult' style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 6 }}>
              <span>Amplification multiplier</span>
              <span style={{ color: C.tealDark }}>{mult}×</span>
            </label>
            <input id='mult' type='range' min='1' max='60' value={mult} onChange={(e) => setMult(Number(e.target.value))} aria-valuetext={`${mult} synthetic trajectories per seed`} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: C.muted, marginTop: 2, marginBottom: 18 }}>
              <span>1× (raw seed)</span><span>60×</span>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Stat v={`${mult}`} l='synthetic trajectories from 1 seed' />
              <Stat v={`${Math.round(mult * 2.4)}`} l='novel object & scene arrangements' />
              <Stat v='1' l='real-world grounding demo (unchanged)' />
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.6, color: C.body, marginTop: 16 }}>
              The foundry’s moat is deliberately aligned with this: we focus on what synthesis cannot fake — real scene and object diversity, real contact dynamics, and rare edge cases — and price per seed rather than per hour.
            </p>
            <p style={{ fontSize: 13, color: C.muted, marginTop: 8 }}>Multiplier visualization is illustrative, not a training guarantee.</p>
          </div>
          <div style={{ flex: '1 1 340px', minWidth: 280, background: '#fff', border: `1px solid ${C.line}`, borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', color: C.muted, textTransform: 'uppercase', marginBottom: 8 }}>Trajectory fan · seed GF-1042</div>
            <svg viewBox='0 0 320 190' style={{ width: '100%', height: 'auto', display: 'block', background: '#FBFCFE', borderRadius: 10 }} role='img' aria-label={`Fan of ${mult} amplified trajectories around one base seed trajectory`}>
              {paths.map((d, i) => (
                <path key={i} d={d} fill='none' stroke={C.teal} strokeWidth='1.4' opacity={0.22} />
              ))}
              <path d={baseD} fill='none' stroke={C.ink} strokeWidth='2.6' strokeLinecap='round' />
              <circle cx={BASE_PTS[0][0]} cy={BASE_PTS[0][1]} r='5' fill='none' stroke={C.ink} strokeWidth='2' />
              <circle cx={BASE_PTS[BASE_PTS.length - 1][0]} cy={BASE_PTS[BASE_PTS.length - 1][1]} r='5' fill='#F4B942' stroke={C.ink} strokeWidth='1.5' />
            </svg>
            <div style={{ display: 'flex', gap: 14, marginTop: 10, fontSize: 13, color: C.muted, flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 3, background: C.ink, borderRadius: 2, display: 'inline-block' }} /> real seed</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 3, background: C.teal, borderRadius: 2, display: 'inline-block' }} /> amplified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- evidence + limits ---------- */
const Evidence = () => (
  <section id='evidence' style={{ padding: '64px 0 8px' }}>
    <div className='wrap'>
      <SectionHead eyebrow='Why now' title='The evidence behind the model' sub='Four recent results make external, embodiment-agnostic demo supply both feasible and in demand.' />
      <div className='cardgrid'>
        {EVIDENCE.map((e) => (
          <div key={e.tag} style={{ background: '#fff', border: `1px solid ${C.line}`, borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: '0.06em', color: C.teal, textTransform: 'uppercase', marginBottom: 8 }}>{e.tag}</div>
            <div style={{ fontSize: 27, fontWeight: 800, color: C.ink, marginBottom: 4 }}>{e.stat}</div>
            <div style={{ fontSize: 14.5, fontWeight: 600, color: C.body, lineHeight: 1.45, marginBottom: 8 }}>{e.label}</div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: C.muted }}>{e.body}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40 }}>
        <SectionHead eyebrow='Honest limits' title='Where we draw the line' sub='A supply chain is only credible if it states what it does not claim.' />
        <div className='cardgrid'>
          {LIMITS.map((l) => (
            <div key={l.title} style={{ background: C.amberSoft, borderLeft: `4px solid ${C.amber}`, borderRadius: 12, padding: 18 }}>
              <h3 style={{ margin: '0 0 6px', fontSize: 16.5, color: C.ink }}>{l.title}</h3>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: C.body }}>{l.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ---------- app ---------- */
export default function App() {
  const [presetTask, setPresetTask] = useState('Kitchen counter-clearing');

  return (
    <>
      <style>{`
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
        body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background: ${C.bg}; color: ${C.ink}; font-size: 16px; -webkit-font-smoothing: antialiased; }
        section[id] { scroll-margin-top: 76px; }
        .wrap { max-width: 1120px; margin: 0 auto; padding-left: 20px; padding-right: 20px; }
        .navlinks { display: flex; gap: 20px; align-items: center; }
        @media (max-width: 800px) { .navlinks { display: none; } }
        .cardgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(268px, 1fr)); gap: 16px; }
        .btn { border: none; cursor: pointer; font-family: inherit; border-radius: 10px; font-weight: 600; transition: background .15s ease; }
        .btn-primary { background: ${C.teal}; color: #fff; font-size: 15.5px; padding: 12px 22px; }
        .btn-primary:hover { background: ${C.tealDark}; }
        .btn-primary:disabled { background: #9DB4AE; cursor: not-allowed; }
        .btn-ghost { background: #fff; color: ${C.tealDark}; font-size: 15px; padding: 11px 18px; border: 1px solid ${C.teal}; }
        .btn-ghost:hover { background: ${C.tealSoft}; }
        .btn-sm { font-size: 13.5px; padding: 7px 12px; border-radius: 8px; background: ${C.tealSoft}; color: ${C.tealDark}; font-weight: 600; }
        .btn-sm:hover { background: #D2E8E0; }
        .pill { display: inline-flex; align-items: center; background: #fff; border: 1px solid ${C.line}; border-radius: 999px; padding: 4px 11px; font-size: 13px; color: ${C.body}; }
        input[type='range'] { -webkit-appearance: none; appearance: none; width: 100%; height: 6px; border-radius: 999px; background: #D7E0EC; outline: none; }
        input[type='range']::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; background: ${C.teal}; border: 3px solid #fff; box-shadow: 0 1px 4px rgba(15,27,45,0.35); cursor: pointer; }
        input[type='range']::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: ${C.teal}; border: 3px solid #fff; box-shadow: 0 1px 4px rgba(15,27,45,0.35); cursor: pointer; }
      `}</style>

      <header style={{ position: 'sticky', top: 0, zIndex: 20, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(8px)', borderBottom: `1px solid ${C.line}` }}>
        <div className='wrap' style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px', flexWrap: 'wrap' }}>
          <Logo />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.01em', lineHeight: 1.2 }}>GripData Foundry</div>
            <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.3 }}>Seed demos for robot foundation models</div>
          </div>
          <nav className='navlinks' style={{ marginLeft: 'auto' }} aria-label='Sections'>
            <button className='btn btn-sm' onClick={() => scrollTo('configure')}>Order</button>
            <button className='btn btn-sm' onClick={() => scrollTo('pipeline')}>Pipeline</button>
            <button className='btn btn-sm' onClick={() => scrollTo('library')}>Library</button>
            <button className='btn btn-sm' onClick={() => scrollTo('amplify')}>Amplify</button>
            <button className='btn btn-sm' onClick={() => scrollTo('evidence')}>Evidence</button>
          </nav>
        </div>
      </header>

      <section style={{ padding: '56px 0 24px' }}>
        <div className='wrap' style={{ display: 'flex', gap: 44, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: '1 1 440px', minWidth: 300 }}>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.teal, marginBottom: 12 }}>Robotics training-data supply chain</div>
            <h1 style={{ fontSize: 42, lineHeight: 1.12, margin: '0 0 16px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              Curated seed demonstrations, minted for co-training.
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: C.body, margin: '0 0 22px', maxWidth: 560 }}>
              Order hundreds of hours of RGBD-captured, calibration-verified manipulation demos from diverse global households — delivered in cross-embodiment formats your VLA can train on today, and amplify tomorrow.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button className='btn btn-primary' data-cta='configure-order' onClick={() => scrollTo('configure')}>Configure a seed order</button>
              <button className='btn btn-ghost' onClick={() => scrollTo('library')}>Browse the demo library</button>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 22 }}>
              <Pill>2,140 seeds in library</Pill>
              <Pill>38 countries</Pill>
              <Pill>RGBD + scene scans on every seed</Pill>
              <Pill>5 delivery formats</Pill>
            </div>
          </div>
          <div style={{ flex: '1 1 380px', minWidth: 300, maxWidth: 520 }}>
            <SeedPreview />
          </div>
        </div>
      </section>

      <Configurator presetTask={presetTask} onPresetTask={setPresetTask} />
      <Pipeline />
      <DemoLibrary onOrderTask={setPresetTask} />
      <Amplifier />
      <Evidence />

      <section style={{ padding: '56px 0 24px' }}>
        <div className='wrap'>
          <div style={{ background: C.teal, borderRadius: 18, padding: '36px 28px', display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: '1 1 320px', minWidth: 260 }}>
              <h2 style={{ margin: '0 0 8px', fontSize: 26, color: '#fff', lineHeight: 1.25 }}>Start with 50 seeds. Scale what works.</h2>
              <p style={{ margin: 0, fontSize: 16, color: '#D9F2EC', lineHeight: 1.55 }}>Rig kits, protocol, curation, and cross-embodiment delivery — one order, one SLA.</p>
            </div>
            <button className='btn btn-ghost' data-cta='footer-cta' style={{ marginLeft: 'auto' }} onClick={() => scrollTo('configure')}>Start a seed order</button>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: `1px solid ${C.line}`, padding: '26px 0 40px' }}>
        <div className='wrap' style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <Logo />
          <div style={{ fontSize: 14, color: C.muted }}>
            GripData Foundry — demonstration data for robot foundation-model teams. Prototype; all figures are illustrative mock data.
          </div>
        </div>
      </footer>
    </>
  );
}
