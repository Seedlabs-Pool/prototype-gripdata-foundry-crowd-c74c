import { useMemo, useState } from 'react';
import { SEEDS, TASKS } from './data';
import { IconSpark } from './icons';

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry(a: number) {
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Seg {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  open: boolean;
}

function buildTraj(id: string) {
  const r = mulberry(hashStr(id));
  const pts = [{ x: 18, y: 64 }];
  for (let i = 0; i < 25; i++) {
    const p = pts[pts.length - 1];
    pts.push({
      x: Math.max(8, Math.min(150, p.x + (r() - 0.42) * 15)),
      y: Math.max(12, Math.min(78, p.y + (r() - 0.5) * 17)),
    });
  }
  const segs: Seg[] = [];
  let open = true;
  for (let i = 0; i < pts.length - 1; i++) {
    if (r() < 0.2) open = !open;
    segs.push({ x1: pts[i].x, y1: pts[i].y, x2: pts[i + 1].x, y2: pts[i + 1].y, open });
  }
  return { segs, start: pts[0], end: pts[pts.length - 1] };
}

function Trajectory({ id }: { id: string }) {
  const t = useMemo(() => buildTraj(id), [id]);
  return (
    <svg className='traj' viewBox='0 0 160 90' role='img' aria-label={'Top-down wrist-pose trajectory for episode ' + id}>
      {t.segs.map((s, i) => (
        <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} className={s.open ? 'segOpen' : 'segClosed'} />
      ))}
      <circle cx={t.start.x} cy={t.start.y} r={3.4} className='trajStart' />
      <circle cx={t.end.x} cy={t.end.y} r={3.4} className='trajEnd' />
    </svg>
  );
}

export default function SeedBrowser() {
  const [region, setRegion] = useState('All regions');
  const [task, setTask] = useState('All tasks');
  const [minQ, setMinQ] = useState(0);
  const [selected, setSelected] = useState(SEEDS[0].id);

  const regionNames = Array.from(new Set(SEEDS.map(s => s.region)));
  const filtered = SEEDS.filter(s =>
    (region === 'All regions' || s.region === region) &&
    (task === 'All tasks' || TASKS.find(t => t.key === s.task)!.name === task) &&
    s.quality >= minQ
  );
  const current = filtered.find(s => s.id === selected) ?? filtered[0];
  const taskName = (k: string) => TASKS.find(t => t.key === k)!.name;

  return (
    <section id='seeds' className='section'>
      <div className='wrap'>
        <div className='sectionHead'>
          <p className='eyebrow'>Sample inventory</p>
          <h2 className='h2'>Every seed, QA-scored and amplifiable</h2>
          <p className='sub'>A live slice of the foundry queue. Filter it, inspect calibration metadata, and preview the exact wrist trajectory you would train on.</p>
        </div>

        <div className='filterBar'>
          <label htmlFor='regionSelect'>Region
            <select id='regionSelect' value={region} onChange={e => setRegion(e.target.value)}>
              <option value='All regions'>All regions</option>
              {regionNames.map(rn => <option key={rn} value={rn}>{rn}</option>)}
            </select>
          </label>
          <label htmlFor='taskSelect'>Task family
            <select id='taskSelect' value={task} onChange={e => setTask(e.target.value)}>
              <option value='All tasks'>All tasks</option>
              {TASKS.map(t => <option key={t.key} value={t.name}>{t.name}</option>)}
            </select>
          </label>
          <label htmlFor='qSelect'>Min quality
            <select id='qSelect' value={minQ} onChange={e => setMinQ(Number(e.target.value))}>
              <option value={0}>Any</option>
              <option value={85}>85 and up</option>
              <option value={90}>90 and up</option>
            </select>
          </label>
        </div>
        <p className='rangeHint'>{filtered.length} of {SEEDS.length} seeds in this slice of the queue</p>

        <div className='browserGrid'>
          <div className='seedList'>
            {filtered.map(s => (
              <button key={s.id} type='button' className={current && s.id === current.id ? 'seedRow on' : 'seedRow'}
                aria-pressed={!!current && s.id === current.id} onClick={() => setSelected(s.id)}>
                <span className='seedId'>{s.id}</span>
                <span className='seedMain'>
                  <span className='seedTask'>{taskName(s.task)}</span>
                  <span className='seedMeta'>{s.region} · {s.city} · {s.sec}s · {s.lighting}</span>
                </span>
                <span className={s.quality >= 90 ? 'badge hi' : 'badge mid'}>Q {s.quality}</span>
                <span className='ampTag'>{s.amplification}×</span>
              </button>
            ))}
            {filtered.length === 0 && <p className='sub'>No seeds match these filters. Loosen one to see more of the queue.</p>}
          </div>

          {current && (
            <div className='detailCard'>
              <div className='detailHead'>
                <h3>{taskName(current.task)}</h3>
                <span className='seedId'>{current.id}</span>
              </div>
              <div className='metaGrid'>
                <div className='metaItem'>Household<strong>{current.household}</strong></div>
                <div className='metaItem'>Lighting<strong>{current.lighting}</strong></div>
                <div className='metaItem'>Objects<strong>{current.objects}</strong></div>
                <div className='metaItem'>Duration · place<strong>{current.sec}s · {current.region}, {current.city}</strong></div>
                <div className='metaItem'>Collector<strong>{current.collector}</strong></div>
                <div className='metaItem'>Scene scan<strong>{current.scan}</strong></div>
              </div>

              <p className='qTitle'>Clip quality</p>
              {[
                { label: 'Pose smoothness', v: Math.min(99, Math.round(current.quality - current.residualMm * 2)) },
                { label: 'Contact clarity', v: Math.min(99, current.quality + 2) },
                { label: 'Protocol compliance', v: Math.max(60, current.quality - 3) },
                { label: 'Scene diversity', v: Math.max(60, current.quality - 5) },
              ].map(row => (
                <div className='qBarRow' key={row.label}>
                  <span>{row.label}</span>
                  <span className='bar'><span className='barFill' style={{ width: row.v + '%' }} /></span>
                  <span>{row.v}</span>
                </div>
              ))}

              <p className='qTitle'>Wrist trajectory · top-down</p>
              <Trajectory id={current.id} />
              <div className='legend'>
                <span><span className='dot' style={{ background: 'var(--teal)' }} /> start</span>
                <span><span className='dot' style={{ background: '#ff8a7a' }} /> end</span>
                <span><span className='dot' style={{ background: 'var(--accent)' }} /> gripper closed</span>
                <span><span className='dot' style={{ background: '#6b7c90' }} /> gripper open</span>
              </div>

              <p className='qTitle'>Calibration metadata</p>
              <div className='kv'>
                <div className='kvRow'><span>hand_eye_residual</span><span>{current.residualMm.toFixed(1)} mm · PASS (gate 2.0)</span></div>
                <div className='kvRow'><span>gripper_latency</span><span>{current.latencyMs} ms</span></div>
                <div className='kvRow'><span>rgb_depth_sync_drift</span><span>{current.syncMs} ms</span></div>
                <div className='kvRow'><span>intrinsics_check</span><span className='pass'>PASS</span></div>
                <div className='kvRow'><span>depth_rms</span><span>{current.depthMm} mm</span></div>
                <div className='kvRow'><span>action_format</span><span>wrist_pose_6d + gripper_state</span></div>
              </div>

              <div className='ampNoteBox'>
                <IconSpark />
                <p>Amplification potential <strong>{current.amplification}×</strong> — {current.contactSegments} contact-rich segments pre-tagged for WANDA-style rearrangement on the shipped scene scan.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
