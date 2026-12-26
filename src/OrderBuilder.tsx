import { useState } from 'react';
import { TASKS, REGIONS, FORMATS } from './data';
import type { TaskKey } from './data';
import { IconClock, IconSpark } from './icons';

const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const num = (n: number) => n.toLocaleString('en-US');

export default function OrderBuilder() {
  const [taskKey, setTaskKey] = useState<TaskKey>('counter');
  const [seeds, setSeeds] = useState(1500);
  const [regions, setRegions] = useState<Set<string>>(new Set(['NA', 'SA']));
  const [formats, setFormats] = useState<Set<string>>(new Set(['lerobot']));
  const [amp, setAmp] = useState(true);
  const [mult, setMult] = useState(20);
  const [requested, setRequested] = useState(false);

  const task = TASKS.find(t => t.key === taskKey)!;
  const hours = (seeds * task.avgSec) / 3600;
  const households = Math.ceil(seeds / task.perHousehold);
  const regionFee = REGIONS.filter(r => regions.has(r.key)).reduce((s, r) => s + r.fee, 0);
  const formatFee = FORMATS.filter(f => formats.has(f.key)).reduce((s, f) => s + f.fee, 0);
  const ampFee = amp ? Math.round(seeds * mult * 0.35) : 0;
  const subtotal = seeds * task.seedPrice + regionFee + formatFee + ampFee;
  const discountRate = seeds >= 4000 ? 0.12 : seeds >= 2000 ? 0.08 : 0;
  const discountAmt = Math.round(subtotal * discountRate);
  const total = subtotal - discountAmt;
  const effective = amp ? seeds * mult : seeds;
  const firstBatch = Math.min(6, 2 + Math.ceil(seeds / 2500));
  const fullWeeks = Math.min(16, Math.ceil(seeds / 900) + 3 + (regions.size > 3 ? 1 : 0));
  const gen = Math.min(98, Math.round(task.baseGen + Math.min(regions.size * 3.5, 21) + Math.min(households / 60, 8) + (amp ? 4 : 0)));

  const toggleRegion = (key: string) => {
    if (regions.has(key) && regions.size === 1) return;
    const next = new Set(regions);
    if (next.has(key)) next.delete(key); else next.add(key);
    setRegions(next);
    setRequested(false);
  };

  const toggleFormat = (key: string) => {
    if (formats.has(key) && formats.size === 1) return;
    const next = new Set(formats);
    if (next.has(key)) next.delete(key); else next.add(key);
    setFormats(next);
    setRequested(false);
  };

  return (
    <section id='configure' className='section'>
      <div className='wrap'>
        <div className='sectionHead'>
          <p className='eyebrow'>Configure</p>
          <h2 className='h2'>Order seed demonstrations like you order compute</h2>
          <p className='sub'>Pick a task family, a seed count, and the diversity you need. You are buying action-ready episodes with calibration metadata — not raw hours.</p>
        </div>
        <div className='builderGrid'>
          <div className='controls'>
            <span className='fieldLabel'>Task family</span>
            <div className='taskGrid'>
              {TASKS.map(t => (
                <button key={t.key} type='button' className={t.key === taskKey ? 'taskCard on' : 'taskCard'} aria-pressed={t.key === taskKey}
                  onClick={() => { setTaskKey(t.key); setRequested(false); }}>
                  <span className='taskName'>{t.name}</span>
                  <span className='taskBlurb'>{t.blurb}</span>
                  <span className='taskMeta'><span>{money(t.seedPrice)} / seed</span><span>~{t.avgSec}s avg</span></span>
                </button>
              ))}
            </div>

            <label className='fieldLabel' htmlFor='seedRange'>Seed count: <strong>{num(seeds)}</strong></label>
            <input id='seedRange' className='range' type='range' min={250} max={6000} step={50} value={seeds}
              onChange={e => { setSeeds(Number(e.target.value)); setRequested(false); }} />
            <div className='rangeHint'>≈ {num(Math.round(hours))} hours of raw demonstration across ≈ {num(households)} households</div>

            <span className='fieldLabel' id='regionLabel'>Collection regions</span>
            <div className='chipRow' role='group' aria-labelledby='regionLabel'>
              {REGIONS.map(r => (
                <button key={r.key} type='button' className={regions.has(r.key) ? 'chip on' : 'chip'} aria-pressed={regions.has(r.key)} onClick={() => toggleRegion(r.key)}>
                  {r.name}{r.fee > 0 && <span className='chipFee'>+{money(r.fee)}</span>}
                </button>
              ))}
            </div>

            <span className='fieldLabel' id='formatLabel'>Delivery formats</span>
            <div className='chipRow' role='group' aria-labelledby='formatLabel'>
              {FORMATS.map(f => (
                <button key={f.key} type='button' className={formats.has(f.key) ? 'chip on' : 'chip'} aria-pressed={formats.has(f.key)} onClick={() => toggleFormat(f.key)}>
                  {f.name}{f.fee > 0 && <span className='chipFee'>+{money(f.fee)}</span>}
                </button>
              ))}
            </div>
            <div className='rangeHint'>{FORMATS.filter(f => formats.has(f.key)).map(f => f.note).join(' · ')}</div>

            <div className='ampPanel'>
              <div className='ampHead'>
                <div>
                  <span className='fieldLabel' style={{ margin: 0 }}><IconSpark /> Synthetic amplification pack<span className='pill'>WANDA-style</span></span>
                  <p className='ampNote'>We pre-tag contact-rich segments and ship Gaussian-splat-ready scene scans, so each seed multiplies on your synthetic engine instead of demanding more human collection.</p>
                </div>
                <button type='button' className={amp ? 'switch on' : 'switch'} role='switch' aria-checked={amp} aria-label='Toggle amplification pack'
                  onClick={() => { setAmp(!amp); setRequested(false); }}>
                  <span className='knob' />
                </button>
              </div>
              {amp && (
                <>
                  <label className='fieldLabel' htmlFor='multRange'>Target multiplier: <strong>{mult}× per seed</strong></label>
                  <input id='multRange' className='range' type='range' min={5} max={40} step={1} value={mult}
                    onChange={e => { setMult(Number(e.target.value)); setRequested(false); }} />
                </>
              )}
            </div>
          </div>

          <aside className='quoteCard' aria-label='Order summary'>
            <div className='quoteTitle'>{task.name}</div>
            <div className='quoteRows'>
              <div className='qRow'><span>Seeds</span><span>{num(seeds)} × {money(task.seedPrice)}</span></div>
              <div className='qRow'><span>Raw hours captured</span><span>{num(Math.round(hours))} h</span></div>
              <div className='qRow'><span>Households</span><span>≈ {num(households)}</span></div>
              <div className='qRow'><span>Region mobilization</span><span>{regionFee > 0 ? money(regionFee) : 'included'}</span></div>
              <div className='qRow'><span>Format conversion</span><span>{formatFee > 0 ? money(formatFee) : 'included'}</span></div>
              {amp && <div className='qRow'><span>Amplification pack</span><span>{money(ampFee)}</span></div>}
              {discountRate > 0 && <div className='qRow good'><span>Volume discount ({Math.round(discountRate * 100)}%)</span><span>−{money(discountAmt)}</span></div>}
            </div>
            <div className='qTotal'><span>Total</span><strong>{money(total)}</strong></div>
            <div className='qEff'>
              <div className='qEffNum'>{num(effective)}</div>
              <div className='qEffLabel'>effective training trajectories{amp ? ` — ${num(seeds)} seeds × ${mult}×` : ' — amplification off'} · ≈ {money(total / effective)} each</div>
            </div>
            <div className='qGen'>
              <div className='qGenHead'><span>Projected generalization index</span><span>{gen}/100</span></div>
              <div className='bar'><span className='barFill' style={{ width: gen + '%' }} /></div>
              <p className='qGenNote'>Diversity-weighted estimate from task family, region spread, and household count. Pilot-validated directionally — not a guarantee.</p>
            </div>
            <div className='qTime'>
              <span><IconClock /> First batch in {firstBatch} wks</span>
              <span>Full delivery in {fullWeeks} wks</span>
            </div>
            {requested ? (
              <div className='confirm' role='status'>
                Order spec saved. A foundry engineer replies within one business day with a pilot plan, rig allocation, and a diversity target sheet for {task.name}.
              </div>
            ) : (
              <button type='button' className='btn btnPrimary btnBlock' data-cta onClick={() => setRequested(true)}>Request this order — {money(total)}</button>
            )}
            <p className='fine'>Priced per seed, not per hour. Every seed ships RGBD plus a scene scan, so it stays amplifiable long after delivery.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
