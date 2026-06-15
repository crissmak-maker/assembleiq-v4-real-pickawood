'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

const PARTS = {
  V01: { code: 'V01', name: 'Structure connector dowel', img: '/parts/V01.png' },
  V02: { code: 'V02', name: 'Structure connector housing', img: '/parts/V02.png' },
  V03: { code: 'V03', name: 'Shelf connector housing', img: '/parts/V03.png' },
  V04: { code: 'V04', name: 'Shelf connector dowel', img: '/parts/V04.png' },
  V05: { code: 'V05', name: 'Wooden dowel', img: '/parts/V05.png' },
  V06: { code: 'V06', name: 'Surface connector', img: '/parts/V06.png' },
  V07: { code: 'V07', name: 'Shelf support', img: '/parts/V07.png' },
  V08: { code: 'V08', name: 'Door buffer / latch', img: '/parts/V08.png' },
  V10: { code: 'V10', name: 'Back wall mount', img: '/parts/V10.png' },
  V11: { code: 'V11', name: 'Anti-tip bracket', img: '/parts/V11.png' },
  V12: { code: 'V12', name: 'Wall screws and dowels', img: '/parts/V12.png' },
  V13: { code: 'V13', name: 'Hinge', img: '/parts/V13.png' },
  V14: { code: 'V14', name: 'Hinge mounting plate', img: '/parts/V14.png' },
  V15: { code: 'V15', name: 'Wood screw Ø4×16', img: '/parts/V15.png' },
  V16: { code: 'V16', name: 'Wood screw Ø4×25', img: '/parts/V16.png' },
  V18: { code: 'V18', name: 'M4 screw', img: '/parts/V18.png' },
  V20: { code: 'V20', name: 'Drawer runner coupling', img: '/parts/V20.png' },
  V21: { code: 'V21', name: 'Drawer runner rail', img: '/parts/V21.png' },
  V22: { code: 'V22', name: 'Adjustment fitting', img: '/parts/V22.png' },
  V31: { code: 'V31', name: 'Base height adjuster', img: '/parts/V31.png' },
  V32: { code: 'V32', name: 'Base cover clip', img: '/parts/V32.png' },
  V45: { code: 'V45', name: 'Clothes rail', img: '/parts/V45.png' },
  V46: { code: 'V46', name: 'Garment lift', img: '/parts/V46.png' },
  V49: { code: 'V49', name: 'LED lighting', img: '/parts/V49.png' },
  C: { code: 'C', name: 'Top / bottom shelf', panel: true },
  SIDE: { code: 'SIDE', name: 'Side panel', panel: true },
  BACK: { code: 'BACK', name: 'Back panel', panel: true },
  DOOR: { code: 'DOOR', name: 'Door / front', panel: true },
  SHELF: { code: 'SHELF', name: 'Shelf', panel: true },
  DRAWER: { code: 'DRAWER', name: 'Drawer panel', panel: true }
}

const step = (n, phase, title, action, parts, focus={x:50,y:50,w:26,h:24}, note='') => ({
  id: n,
  phase,
  title,
  action,
  image: `/manual/step-${String(n).padStart(2,'0')}.png`,
  parts: parts.map(p => ({ ...PARTS[p.code], qty: p.qty || 1 })),
  focus,
  note
})

const STEPS = [
  step(1,'Preparation','Sort all panels','Group large panels, shelves and hardware before starting.',[{code:'SIDE',qty:2},{code:'SHELF',qty:4}],{x:50,y:46,w:68,h:48},'Start only after the workspace is clear.'),
  step(2,'Pre-assembly','Install V01 in side panels','Screw the structure connector dowels into the side panels.',[{code:'V01',qty:8},{code:'SIDE',qty:2}],{x:20,y:68,w:28,h:28},'Dowels must sit straight.'),
  step(3,'Pre-assembly','Insert V02 and V05','Press connector housings and wooden dowels into top and bottom shelves.',[{code:'V02',qty:4},{code:'V05',qty:4},{code:'C',qty:2}],{x:62,y:40,w:32,h:30},'V02 and V05 are not interchangeable.'),
  step(4,'Pre-assembly','Fit base feet','Press base feet into the inverted base; rounded sides face outward.',[{code:'V31',qty:4},{code:'C',qty:1}],{x:36,y:33,w:46,h:34},'Check orientation before pressing.'),
  step(5,'Pre-assembly','Prepare shelf connectors','Press shelf connector housings into the shelves.',[{code:'V03',qty:4},{code:'SHELF',qty:1}],{x:34,y:30,w:36,h:30},'Use a rubber mallet gently.'),
  step(6,'Pre-assembly','Join split panels','Connect split panels with surface connectors and tighten alternately.',[{code:'V02',qty:2},{code:'V05',qty:2},{code:'V06',qty:2}],{x:55,y:55,w:36,h:28},'Tighten gradually and alternately.'),
  step(7,'Structure','Connect base to left side','Slide the base panel into the left side and lock the housings.',[{code:'V01',qty:2},{code:'V02',qty:2},{code:'V05',qty:2},{code:'SIDE',qty:1}],{x:70,y:36,w:34,h:28},'Do not close the structure yet.'),
  step(8,'Structure','Insert back panel','Place the back panel into the grooves of the side and bottom panel.',[{code:'BACK',qty:1},{code:'SIDE',qty:1}],{x:66,y:24,w:26,h:34},'The panel must sit fully inside the groove.'),
  step(9,'Structure','Add top shelf','Slide the top shelf in place and lock the housings.',[{code:'V02',qty:2},{code:'V05',qty:2},{code:'C',qty:1}],{x:68,y:28,w:38,h:32},'Seat the shelf before tightening.'),
  step(10,'Structure','Close the first column','Follow the sequence: bottom, back panel, top, then right side.',[{code:'BACK',qty:1},{code:'SIDE',qty:2},{code:'C',qty:2}],{x:50,y:50,w:70,h:65},'Sequence matters.'),
  step(11,'Structure','Fix shelves','Screw shelf dowels into the stringers and slide shelves down from above.',[{code:'V03',qty:2},{code:'V04',qty:2},{code:'SHELF',qty:1}],{x:65,y:36,w:32,h:28},'At least one shelf per column should be fixed.'),
  step(12,'Structure','Use shelf supports','Insert shelf supports into the mounting strip and lower the shelf.',[{code:'V07',qty:4},{code:'SHELF',qty:1}],{x:62,y:32,w:30,h:24},'Choose matching hole height on both sides.'),
  step(13,'Safety','Level the wardrobe','Use a spirit level and adjust the plinth feet.',[{code:'V31',qty:4}],{x:50,y:62,w:62,h:28},'Level before installing doors.'),
  step(14,'Safety','Attach base cover','Slide the base panel with clips onto the base feet.',[{code:'V31',qty:4},{code:'V32',qty:4}],{x:56,y:58,w:54,h:30},'Do this after leveling.'),
  step(15,'Safety','Secure to wall','Fix the structure to the wall with anti-tip brackets.',[{code:'V11',qty:2},{code:'V12',qty:2},{code:'V15',qty:2}],{x:55,y:18,w:32,h:24},'This is a safety-critical step.'),
  step(16,'Fronts','Choose correct hinge','Match hinge type to the front mounting position.',[{code:'V13',qty:2},{code:'V15',qty:4}],{x:77,y:26,w:26,h:42},'Wrong hinge type causes misalignment.'),
  step(17,'Fronts','Install mounting plates','Insert mounting plates with arrows pointing forward.',[{code:'V14',qty:2}],{x:67,y:45,w:30,h:28},'Arrow direction matters.'),
  step(18,'Fronts','Clip hinges in place','Hook the hinge front edge, then press the rear until it clicks.',[{code:'V13',qty:2},{code:'V14',qty:2},{code:'DOOR',qty:1}],{x:62,y:45,w:32,h:32},'Listen for the click.'),
  step(19,'Fronts','Attach handles','Fasten handles through pre-drilled holes with M4 screws.',[{code:'V18',qty:2},{code:'DOOR',qty:1}],{x:70,y:42,w:30,h:30},'Use shorter screws for glass doors.'),
  step(20,'Drawers','Prepare drawer sides','Install eccentric screws and wooden dowels in the drawer sides.',[{code:'V01',qty:4},{code:'V05',qty:4},{code:'DRAWER',qty:2}],{x:55,y:44,w:42,h:34},'Make sure both sides match.'),
  step(21,'Drawers','Insert drawer housings','Press housings into front and rear panels with arrows outward.',[{code:'V02',qty:4},{code:'DRAWER',qty:2}],{x:48,y:40,w:34,h:34},'Open side and arrows must point outward.'),
  step(22,'Drawers','Assemble drawer box','Join panels and turn housings 180° to lock.',[{code:'V01',qty:4},{code:'V02',qty:4},{code:'V16',qty:4}],{x:53,y:52,w:48,h:46},'Turn fully to lock.'),
  step(23,'Interior','Install clothes rail','Fix brackets in the holes and hang the rail.',[{code:'V45',qty:1}],{x:50,y:58,w:66,h:30},'Rail should sit in both brackets.'),
  step(24,'Lighting','Install LED strip','Measure, remove adhesive protector and press the LED strip to the shelf.',[{code:'V49',qty:1}],{x:50,y:30,w:60,h:28},'Measure before peeling adhesive.'),
]

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)) }
function distance(touches) {
  const [a,b] = touches
  return Math.hypot(a.clientX-b.clientX, a.clientY-b.clientY)
}

function Diagram({ step }) {
  const [manualScale, setManualScale] = useState(1)
  const [pan, setPan] = useState({x:0,y:0})
  const [auto, setAuto] = useState(true)
  const touch = useRef({ mode:null, startDist:0, scale:1, lastX:0, lastY:0 })

  useEffect(() => {
    setManualScale(1)
    setPan({x:0,y:0})
    setAuto(true)
    const t = setTimeout(() => setAuto(false), 1250)
    return () => clearTimeout(t)
  }, [step.id])

  const scale = auto ? 1.22 : manualScale
  const origin = `${step.focus.x}% ${step.focus.y}%`
  const transform = `translate(${pan.x}px, ${pan.y}px) scale(${scale})`

  function onTouchStart(e) {
    if (e.touches.length === 2) {
      touch.current = { ...touch.current, mode:'pinch', startDist: distance(e.touches), scale: manualScale }
      setAuto(false)
    } else if (e.touches.length === 1 && manualScale > 1.02) {
      touch.current = { ...touch.current, mode:'pan', lastX:e.touches[0].clientX, lastY:e.touches[0].clientY }
    }
  }
  function onTouchMove(e) {
    if (touch.current.mode === 'pinch' && e.touches.length === 2) {
      e.preventDefault()
      const next = clamp(touch.current.scale * distance(e.touches) / touch.current.startDist, 1, 3.2)
      setManualScale(next)
    } else if (touch.current.mode === 'pan' && e.touches.length === 1) {
      e.preventDefault()
      const x = e.touches[0].clientX, y = e.touches[0].clientY
      const dx = x - touch.current.lastX, dy = y - touch.current.lastY
      touch.current.lastX = x; touch.current.lastY = y
      setPan(p => ({ x: clamp(p.x+dx, -140, 140), y: clamp(p.y+dy, -100, 100) }))
    }
  }
  function onTouchEnd() {
    touch.current.mode = null
    if (manualScale <= 1.03) setPan({x:0,y:0})
  }
  function resetZoom() {
    setManualScale(1); setPan({x:0,y:0}); setAuto(true); setTimeout(() => setAuto(false), 900)
  }

  return (
    <section className="diagram-card" aria-label="Assembly diagram">
      <button className="help-orb" aria-label="Help">?</button>
      <div
        className="diagram-viewport"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onDoubleClick={resetZoom}
      >
        <div className="diagram-stage" style={{ transformOrigin: origin, transform }}>
          <img src={step.image} alt={`Diagram for ${step.title}`} draggable="false" />
          <span className="focus-ring" style={{ left:`${step.focus.x}%`, top:`${step.focus.y}%`, width:`${step.focus.w}%`, height:`${step.focus.h}%` }} />
        </div>
      </div>
      <div className="diagram-hint">Pinch to inspect · double tap to refocus</div>
    </section>
  )
}

function PartCard({ part, onPeekStart, onPeekEnd }) {
  return (
    <button
      className="part-card"
      onMouseDown={() => onPeekStart(part)}
      onMouseUp={onPeekEnd}
      onMouseLeave={onPeekEnd}
      onTouchStart={() => onPeekStart(part)}
      onTouchEnd={onPeekEnd}
      onTouchCancel={onPeekEnd}
      aria-label={`Hold to preview ${part.code}`}
    >
      <div className="part-image">
        {part.img ? <img src={part.img} alt={part.name} /> : <div className="panel-icon" />}
      </div>
      <div className="part-text">
        <div className="part-code"><strong>{part.code}</strong><span>×{part.qty}</span></div>
        <p>{part.name}</p>
      </div>
    </button>
  )
}

function QuickPeek({ part }) {
  if (!part) return null
  return (
    <div className="peek-layer" aria-live="polite">
      <div className="peek-card">
        <div className="peek-code">{part.code}</div>
        <div className="peek-img">{part.img ? <img src={part.img} alt="" /> : <div className="panel-icon large" />}</div>
        <div className="peek-name">{part.name}</div>
        <div className="peek-qty">Quantity in this step: ×{part.qty}</div>
      </div>
    </div>
  )
}

export default function App() {
  const [index, setIndex] = useState(3)
  const [peek, setPeek] = useState(null)
  const [issueOpen, setIssueOpen] = useState(false)
  const current = STEPS[index]
  const progress = ((index+1) / STEPS.length) * 100
  const prev = () => setIndex(i => Math.max(0, i-1))
  const next = () => setIndex(i => Math.min(STEPS.length-1, i+1))
  const phaseLabel = useMemo(() => current.phase, [current.phase])

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <h1>AssembleIQ</h1>
          <span>{phaseLabel}</span>
        </div>
        <div className="step-pill">Step {index+1} of {STEPS.length}</div>
      </header>

      <div className="progress-track"><span style={{ width:`${progress}%` }} /></div>

      <section className="step-card">
        <div className="eyebrow">Focus point</div>
        <h2>{current.title}</h2>
        <Diagram step={current} />
        <p className="action-copy">{current.action}</p>
        {current.note ? <p className="note-copy">{current.note}</p> : null}

        <div className="parts-strip">
          {current.parts.map((part, i) => <PartCard key={`${part.code}-${i}`} part={part} onPeekStart={setPeek} onPeekEnd={() => setPeek(null)} />)}
        </div>

        <button className="issue-row" onClick={() => setIssueOpen(v => !v)}>
          <span className="issue-icon">?</span>
          <span>Missing or damaged?</span>
          <span className="chev">›</span>
        </button>
        {issueOpen && (
          <div className="issue-panel">
            <button>Part is missing</button>
            <button>Part is damaged</button>
            <button>Instruction is unclear</button>
          </div>
        )}

        <button className="correct-btn" onClick={next}>✓ Looks correct</button>
        <div className="nav-row">
          <button onClick={prev} disabled={index===0}>Back</button>
          <button className="primary" onClick={next} disabled={index===STEPS.length-1}>Next</button>
        </div>
      </section>

      <QuickPeek part={peek} />
    </main>
  )
}
