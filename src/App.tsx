import OrderBuilder from './OrderBuilder';
import SeedBrowser from './SeedBrowser';
import { Logo, IconRig, IconChecklist, IconShield, IconBox, IconCheck, IconArrow } from './icons';
import { EVIDENCE, PIPELINE, SHIPS_WITH, HONESTY } from './data';

const CSS = `
:root{--bg:#0e131a;--panel:#151c25;--panel2:#1b2431;--line:#2a3644;--text:#e9eef5;--muted:#a5b4c6;--accent:#ffb454;--ink:#241703;--teal:#5fd4c4;--good:#7ee2a8;--radius:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--text);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:16px;line-height:1.55}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
button{font:inherit;color:inherit;background:none;border:none;cursor:pointer;padding:0}
.wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.icon{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.logoMark{width:34px;height:34px;flex:none}
.logoBg{fill:var(--accent)}
.logoStroke{fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.logoDot{fill:var(--ink)}
.hdr{position:sticky;top:0;z-index:50;background:rgba(14,19,26,0.93);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.hdrInner{display:flex;align-items:center;gap:16px;flex-wrap:wrap;max-width:1120px;margin:0 auto;padding:10px 20px}
.brand{display:flex;align-items:center;gap:10px;margin-right:auto}
.brandName{font-size:17px;font-weight:700;line-height:1.2;letter-spacing:.2px}
.brandTag{font-size:12.5px;color:var(--muted);line-height:1.3}
.nav{display:flex;gap:2px;flex-wrap:wrap}
.navLink{color:var(--muted);text-decoration:none;font-size:14.5px;padding:8px 10px;border-radius:8px}
.navLink:hover{color:var(--text);background:var(--panel2)}
@media(max-width:800px){.nav{display:none}}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;padding:12px 20px;font-size:15.5px;font-weight:600;min-height:46px;transition:filter .12s ease,transform .12s ease,border-color .12s ease}
.btnPrimary{background:var(--accent);color:var(--ink)}
.btnPrimary:hover{filter:brightness(1.07)}
.btnPrimary:active{transform:translateY(1px)}
.btnGhost{border:1px solid var(--line);background:var(--panel);color:var(--text)}
.btnGhost:hover{border-color:var(--accent)}
.btnBlock{width:100%}
.btnSm{padding:9px 16px;min-height:40px;font-size:14.5px}
.btn .icon{width:18px;height:18px}
.hero{padding:64px 0 52px;background:radial-gradient(900px 460px at 85% -10%,rgba(255,180,84,.09),transparent 60%),var(--bg)}
.heroGrid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:44px;align-items:center}
@media(max-width:900px){.heroGrid{grid-template-columns:1fr;gap:30px}.hero{padding:44px 0 40px}}
.eyebrow{color:var(--accent);font-size:13px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;margin:0 0 14px}
.h1{font-size:clamp(30px,5.2vw,46px);line-height:1.08;margin:0 0 18px;letter-spacing:-.5px}
.lede{font-size:17.5px;color:var(--muted);max-width:580px;margin:0 0 26px}
.heroCtas{display:flex;gap:12px;flex-wrap:wrap}
.heroPoints{list-style:none;display:flex;flex-wrap:wrap;gap:10px 22px;padding:0;margin:26px 0 0}
.heroPoints li{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:14.5px}
.heroPoints .icon{width:16px;height:16px;color:var(--teal)}
.heroVisual{display:flex;justify-content:center}
.heroCap{text-align:center;color:var(--muted);font-size:13px;margin:12px auto 0;max-width:400px}
.statBand{border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:var(--panel)}
.statGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;padding-top:20px;padding-bottom:20px}
.stat{padding:6px 14px 6px 0}
.statValue{font-size:24px;font-weight:700;color:var(--accent);letter-spacing:-.3px}
.statLabel{font-size:13.5px;color:var(--muted);margin-top:4px;line-height:1.45}
.section{padding:64px 0;scroll-margin-top:76px}
.sectionHead{max-width:700px;margin-bottom:34px}
.h2{font-size:clamp(24px,3.4vw,32px);line-height:1.15;margin:0 0 12px;letter-spacing:-.4px}
.sub{color:var(--muted);font-size:16px;margin:0}
.pipeGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}
.pipeCard{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:20px}
.pipeTop{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
.stepNum{font-size:12.5px;font-weight:700;color:var(--accent);letter-spacing:1.2px}
.pipeTop .icon{width:26px;height:26px;color:var(--teal)}
.pipeCard h3{margin:0 0 8px;font-size:17px}
.pipeCard p{margin:0;color:var(--muted);font-size:14.5px;line-height:1.5}
.builderGrid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:24px;align-items:start}
@media(max-width:960px){.builderGrid{grid-template-columns:1fr}}
.fieldLabel{display:block;font-size:14px;font-weight:700;margin:28px 0 10px}
.fieldLabel strong{color:var(--accent)}
.fieldLabel .icon{width:16px;height:16px;color:var(--teal);vertical-align:-3px;margin-right:5px}
.controls>.fieldLabel:first-child{margin-top:0}
.taskGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}
.taskCard{display:flex;flex-direction:column;gap:6px;text-align:left;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px;transition:border-color .12s ease}
.taskCard:hover{border-color:var(--muted)}
.taskCard.on{border-color:var(--accent);background:var(--panel2)}
.taskName{font-weight:700;font-size:15px}
.taskBlurb{color:var(--muted);font-size:13.5px;line-height:1.45}
.taskMeta{display:flex;gap:12px;flex-wrap:wrap;font-size:13px;font-weight:600;color:var(--teal);margin-top:2px}
.range{width:100%;accent-color:var(--accent)}
.rangeHint{font-size:13.5px;color:var(--muted);margin-top:8px}
.chipRow{display:flex;flex-wrap:wrap;gap:8px}
.chip{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--panel);color:var(--text);border-radius:999px;padding:8px 14px;font-size:14px}
.chip:hover{border-color:var(--muted)}
.chip.on{border-color:var(--accent);color:var(--accent);background:rgba(255,180,84,.08)}
.chipFee{font-size:12.5px;color:var(--muted)}
.chip.on .chipFee{color:var(--accent);opacity:.85}
.ampPanel{margin-top:28px;background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:18px}
.ampHead{display:flex;gap:16px;align-items:flex-start;justify-content:space-between}
.ampNote{color:var(--muted);font-size:13.5px;line-height:1.5;max-width:440px;margin:8px 0 0}
.pill{font-size:11px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;background:rgba(95,212,196,.14);color:var(--teal);border-radius:6px;padding:2px 7px;margin-left:8px}
.switch{position:relative;width:52px;height:30px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);flex:none;transition:background .15s ease,border-color .15s ease}
.switch .knob{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:var(--muted);transition:transform .15s ease,background .15s ease}
.switch.on{background:rgba(255,180,84,.25);border-color:var(--accent)}
.switch.on .knob{transform:translateX(22px);background:var(--accent)}
.quoteCard{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:22px;position:sticky;top:86px}
@media(max-width:960px){.quoteCard{position:static}}
.quoteTitle{font-size:18px;font-weight:700;padding-bottom:14px;border-bottom:1px solid var(--line)}
.quoteRows{padding:14px 0;display:flex;flex-direction:column;gap:9px}
.qRow{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;color:var(--muted)}
.qRow span:last-child{color:var(--text);text-align:right}
.qRow.good span{color:var(--good)}
.qTotal{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid var(--line);padding-top:14px;font-size:15px}
.qTotal strong{font-size:26px;color:var(--accent);letter-spacing:-.5px}
.qEff{margin:16px 0;background:var(--panel2);border-radius:10px;padding:14px}
.qEffNum{font-size:28px;font-weight:700;color:var(--teal);letter-spacing:-.5px}
.qEffLabel{font-size:13px;color:var(--muted);margin-top:3px;line-height:1.45}
.qGenHead{display:flex;justify-content:space-between;font-size:13.5px;color:var(--muted);margin-bottom:7px}
.qGenHead span:last-child{color:var(--text);font-weight:700}
.bar{display:block;height:8px;background:var(--panel2);border-radius:999px;overflow:hidden}
.barFill{display:block;height:100%;background:linear-gradient(90deg,var(--teal),var(--accent));border-radius:999px}
.qGenNote{font-size:12.5px;color:var(--muted);margin:8px 0 0;line-height:1.45}
.qTime{display:flex;gap:18px;flex-wrap:wrap;font-size:14px;color:var(--muted);margin:16px 0}
.qTime span{display:inline-flex;align-items:center;gap:7px}
.qTime .icon{width:16px;height:16px;color:var(--accent)}
.fine{font-size:12.5px;color:var(--muted);line-height:1.5;margin:12px 0 0}
.confirm{background:rgba(126,226,168,.1);border:1px solid rgba(126,226,168,.4);color:var(--good);border-radius:10px;padding:14px;font-size:14.5px;line-height:1.5}
.filterBar{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:6px}
.filterBar label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700;color:var(--muted)}
select{background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:10px;padding:9px 12px;font:inherit;font-size:14.5px;min-height:42px}
.browserGrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start;margin-top:18px}
@media(max-width:900px){.browserGrid{grid-template-columns:1fr}}
.seedList{display:flex;flex-direction:column;gap:8px}
.seedRow{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;width:100%;text-align:left;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px 14px;transition:border-color .12s ease}
.seedRow:hover{border-color:var(--muted)}
.seedRow.on{border-color:var(--accent);background:var(--panel2)}
.seedId{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13.5px;color:var(--teal)}
.seedMain{flex:1 1 170px;min-width:0}
.seedTask{display:block;font-weight:700;font-size:14.5px}
.seedMeta{display:block;color:var(--muted);font-size:13px;margin-top:2px}
.badge{font-size:12.5px;font-weight:700;border-radius:7px;padding:3px 8px;flex:none}
.badge.hi{color:var(--good);background:rgba(126,226,168,.12)}
.badge.mid{color:var(--accent);background:rgba(255,180,84,.12)}
.ampTag{color:var(--teal);font-size:13px;font-weight:700;flex:none}
.detailCard{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:20px}
.detailHead{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:16px}
.detailHead h3{margin:0;font-size:17px}
.metaGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px 16px;margin-bottom:4px}
.metaItem{font-size:12.5px;color:var(--muted)}
.metaItem strong{display:block;color:var(--text);font-size:14px;font-weight:600;margin-top:2px}
.qTitle{font-size:12.5px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:1px;margin:20px 0 10px}
.qBarRow{display:flex;align-items:center;gap:10px;margin-bottom:8px}
.qBarRow>span:first-child{flex:0 0 128px;font-size:13.5px;color:var(--muted)}
.qBarRow .bar{flex:1}
.qBarRow>span:last-child{flex:none;width:32px;text-align:right;font-size:13px;font-weight:700}
.traj{width:100%;height:auto;background:var(--panel2);border:1px solid var(--line);border-radius:10px}
.segOpen{stroke:#6b7c90;stroke-width:2.2;stroke-linecap:round}
.segClosed{stroke:var(--accent);stroke-width:2.6;stroke-linecap:round}
.trajStart{fill:var(--teal)}
.trajEnd{fill:#ff8a7a}
.legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12.5px;color:var(--muted);margin-top:10px}
.legend span{display:inline-flex;align-items:center;gap:6px}
.dot{width:9px;height:9px;border-radius:50%;display:inline-block;flex:none}
.kv{background:var(--panel2);border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:7px}
.kvRow{display:flex;justify-content:space-between;gap:12px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px}
.kvRow span:first-child{color:var(--muted)}
.kvRow span:last-child{color:var(--text);text-align:right;word-break:break-word}
.kvRow .pass{color:var(--good)}
.ampNoteBox{display:flex;gap:10px;align-items:flex-start;margin-top:16px;background:rgba(95,212,196,.07);border:1px solid rgba(95,212,196,.3);border-radius:10px;padding:12px 14px}
.ampNoteBox .icon{width:18px;height:18px;color:var(--teal);margin-top:2px}
.ampNoteBox p{margin:0;font-size:13.5px;color:var(--muted);line-height:1.5}
.ampNoteBox strong{color:var(--teal)}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:24px}
.panel h3{margin:0 0 14px;font-size:18px}
.checkList{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11px}
.checkList li{display:flex;gap:10px;align-items:flex-start;color:var(--muted);font-size:14.5px;line-height:1.5}
.checkList .icon{width:17px;height:17px;color:var(--teal);margin-top:2px}
.honestList{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.honestList li{color:var(--muted);font-size:14.5px;padding-left:14px;border-left:2px solid var(--accent);line-height:1.55}
.ctaBand{border-top:1px solid var(--line);background:var(--panel);padding:52px 0}
.ctaInner{display:flex;gap:24px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.ctaInner .h2{margin-bottom:8px}
.foot{padding:28px 0 40px}
.footInner{display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.footNote{color:var(--muted);font-size:13px;margin:0}
.rigSvg{width:100%;max-width:400px;height:auto}
.rigSvg text{font-size:11px;fill:var(--muted)}
.rigSvg .lblStrong{fill:var(--teal);font-weight:600}
.rigSvg .leader{stroke:var(--line);stroke-width:1;stroke-dasharray:3 3}
.rigSvg .bodyFill{fill:var(--panel2);stroke:var(--line);stroke-width:1.5}
.rigSvg .accentStroke{fill:none;stroke:var(--accent);stroke-width:2.4;stroke-linecap:round}
.rigSvg .lens{fill:var(--panel);stroke:var(--accent);stroke-width:2}
.rigSvg .fov{stroke:var(--teal);stroke-width:1;stroke-dasharray:4 4;opacity:.7}
.rigSvg .scene{fill:none;stroke:var(--muted);stroke-width:1.5}
`;

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function stepIcon(key: string) {
  if (key === 'rig') return <IconRig />;
  if (key === 'checklist') return <IconChecklist />;
  if (key === 'shield') return <IconShield />;
  return <IconBox />;
}

function RigDiagram() {
  return (
    <svg className='rigSvg' viewBox='0 0 360 320' role='img' aria-label='Diagram of the GripData handheld capture rig: a calibrated RGBD camera on a handle above a standardized parallel gripper, imaging a kitchen counter scene'>
      <polygon points='180,52 62,268 298,268' fill='rgba(95,212,196,0.05)' />
      <line x1='180' y1='52' x2='62' y2='268' className='fov' />
      <line x1='180' y1='52' x2='298' y2='268' className='fov' />
      <rect x='138' y='12' width='84' height='34' rx='9' className='bodyFill' />
      <circle cx='180' cy='29' r='8' className='lens' />
      <rect x='168' y='46' width='24' height='106' rx='10' className='bodyFill' />
      <rect x='192' y='98' width='13' height='24' rx='5' className='accentStroke' />
      <rect x='154' y='152' width='52' height='16' rx='6' className='bodyFill' />
      <path d='M164 168v28a8 8 0 0 0 8 8h8' className='accentStroke' />
      <path d='M196 168v28a8 8 0 0 1-8 8h-8' className='accentStroke' />
      <line x1='40' y1='268' x2='320' y2='268' className='scene' strokeWidth='2' />
      <rect x='84' y='240' width='26' height='28' rx='5' className='scene' />
      <path d='M110 246a9 9 0 0 1 0 16' className='scene' />
      <ellipse cx='212' cy='262' rx='30' ry='7' className='scene' />
      <rect x='258' y='230' width='22' height='38' rx='5' className='scene' />
      <line x1='256' y1='236' x2='282' y2='236' className='scene' />
      <text x='14' y='34'>calibrated RGBD + IMU</text>
      <line x1='134' y1='30' x2='150' y2='22' className='leader' />
      <text x='246' y='92'>wrist pose @ 90 Hz</text>
      <line x1='242' y1='88' x2='194' y2='88' className='leader' />
      <text x='246' y='132'>trigger = episode</text>
      <line x1='242' y1='128' x2='208' y2='112' className='leader' />
      <text x='246' y='196'>parallel gripper</text>
      <line x1='242' y1='192' x2='200' y2='188' className='leader' />
      <text x='30' y='170' className='lblStrong'>RGBD depth cone</text>
      <text x='14' y='304'>Gaussian-splat ready scene scan</text>
      <line x1='96' y1='296' x2='120' y2='272' className='leader' />
    </svg>
  );
}

export default function App() {
  return (
    <div>
      <style>{CSS}</style>
      <header className='hdr'>
        <div className='hdrInner'>
          <div className='brand'>
            <Logo />
            <div>
              <div className='brandName'>GripData Foundry</div>
              <div className='brandTag'>Demonstration data foundry for robot foundation models</div>
            </div>
          </div>
          <nav className='nav' aria-label='Sections'>
            <a className='navLink' href='#how'>Pipeline</a>
            <a className='navLink' href='#configure'>Configure</a>
            <a className='navLink' href='#seeds'>Seed browser</a>
            <a className='navLink' href='#evidence'>Evidence</a>
          </nav>
          <button type='button' className='btn btnPrimary btnSm' onClick={() => scrollTo('configure')}>Configure order</button>
        </div>
      </header>

      <main>
        <section className='hero'>
          <div className='wrap heroGrid'>
            <div>
              <p className='eyebrow'>Robotics AI data services · UMI-class rigs</p>
              <h1 className='h1'>Real-world robot demo seeds, ordered like compute.</h1>
              <p className='lede'>GripData Foundry crowdsources demonstrations on standardized handheld rigs — RGBD, scene scans, and embodiment-agnostic wrist-pose actions from diverse global households — curated, calibrated, and delivered ready to co-train. Every seed is built to multiply through synthetic amplification.</p>
              <div className='heroCtas'>
                <button type='button' className='btn btnPrimary' data-cta onClick={() => scrollTo('configure')}>Configure a data order <IconArrow /></button>
                <button type='button' className='btn btnGhost' onClick={() => scrollTo('seeds')}>Browse sample seeds</button>
              </div>
              <ul className='heroPoints'>
                <li><IconCheck /> Wrist-pose + gripper state, embodiment-agnostic</li>
                <li><IconCheck /> RGBD and scene scan in every episode</li>
                <li><IconCheck /> LeRobot · Open X-Embodiment · RDT formats</li>
              </ul>
            </div>
            <div className='heroVisual'>
              <div>
                <RigDiagram />
                <p className='heroCap'>The foundry rig — a $250-class bill of materials, embodiment-agnostic by construction.</p>
              </div>
            </div>
          </div>
        </section>

        <section id='evidence' className='statBand'>
          <div className='wrap statGrid'>
            {EVIDENCE.map(e => (
              <div className='stat' key={e.value}>
                <div className='statValue'>{e.value}</div>
                <div className='statLabel'>{e.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id='how' className='section'>
          <div className='wrap'>
            <div className='sectionHead'>
              <p className='eyebrow'>The pipeline</p>
              <h2 className='h2'>From rig kit to training-ready episodes</h2>
              <p className='sub'>Three pieces sold as one product: capture hardware, protocol-enforced collection, and a QA-to-delivery pipeline that industrializes curation as a service.</p>
            </div>
            <div className='pipeGrid'>
              {PIPELINE.map((p, i) => (
                <article className='pipeCard' key={p.title}>
                  <div className='pipeTop'>
                    <span className='stepNum'>STEP 0{i + 1}</span>
                    {stepIcon(p.icon)}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <OrderBuilder />

        <SeedBrowser />

        <section className='section'>
          <div className='wrap'>
            <div className='sectionHead'>
              <p className='eyebrow'>The fine print</p>
              <h2 className='h2'>What ships in every seed — and where we draw the line</h2>
            </div>
            <div className='grid2'>
              <div className='panel'>
                <h3>Ships with every seed</h3>
                <ul className='checkList'>
                  {SHIPS_WITH.map(item => <li key={item}><IconCheck />{item}</li>)}
                </ul>
              </div>
              <div className='panel'>
                <h3>Where we don’t claim magic</h3>
                <ul className='honestList'>
                  {HONESTY.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className='ctaBand'>
          <div className='wrap ctaInner'>
            <div>
              <h2 className='h2'>Start with a 250-seed pilot</h2>
              <p className='sub'>One task family, two regions, first batch in three weeks. Measure generalization gain per seed before you scale the order.</p>
            </div>
            <button type='button' className='btn btnPrimary' data-cta onClick={() => scrollTo('configure')}>Configure your pilot <IconArrow /></button>
          </div>
        </section>
      </main>

      <footer className='foot'>
        <div className='wrap footInner'>
          <div className='brand'>
            <Logo />
            <div>
              <div className='brandName'>GripData Foundry</div>
              <div className='brandTag'>Demonstration data foundry for robot foundation models</div>
            </div>
          </div>
          <p className='footNote'>Interactive prototype · All seeds, prices, and metrics are illustrative mock data.</p>
        </div>
      </footer>
    </div>
  );
}
