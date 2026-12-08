import { useRef, useState } from 'react'
import { Activity, BrainCircuit, Database, FileStack, FileText, Layers3, Server } from 'lucide-react'
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { systemLayers } from '../data/portfolio'

const icons = { activity: Activity, brain: BrainCircuit, database: Database, files: FileStack, layers: Layers3, report: FileText, server: Server }
const planes = [
  { key: 'delivery', y: 92 },
  { key: 'intelligence', y: 179 },
  { key: 'data', y: 266 },
]

export function SystemsVisual() {
  const [active, setActive] = useState('intelligence')
  const selected = systemLayers.find(layer => layer.key === active)
  const reduceMotion = useReducedMotion()
  const stage = useRef(null)
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rotateX = useSpring(tiltX, { stiffness: 140, damping: 25 })
  const rotateY = useSpring(tiltY, { stiffness: 140, damping: 25 })

  function updateTilt(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const box = stage.current.getBoundingClientRect()
    tiltX.set((0.5 - (event.clientY - box.top) / box.height) * 7)
    tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 9)
  }

  function resetTilt() {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <div className="systems-visual" aria-label="Interactive system layers">
      <div className="visual-top"><Layers3 size={15} aria-hidden="true" /> <span>System layers</span></div>
      <div className="system-stage" ref={stage} onPointerMove={updateTilt} onPointerLeave={resetTilt}>
        <m.svg className="layer-drawing" viewBox="0 0 470 343" role="presentation" aria-hidden="true" style={reduceMotion ? undefined : { rotateX, rotateY }}>
          <defs>
            <linearGradient id="plane-fill" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#17335d" /><stop offset="1" stopColor="#101b2e" />
            </linearGradient>
            <linearGradient id="selected-plane-fill" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#2b5c9c" /><stop offset="1" stopColor="#102d53" />
            </linearGradient>
            <pattern id="plane-grid" width="19" height="19" patternUnits="userSpaceOnUse" patternTransform="matrix(.93 .39 -.93 .39 235 0)">
              <path d="M19 0H0V19" fill="none" stroke="#9ecaff" strokeOpacity=".24" strokeWidth="1" />
            </pattern>
            <radialGradient id="diagram-halo">
              <stop stopColor="#3269bd" stopOpacity=".23" /><stop offset="1" stopColor="#3269bd" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="235" cy="184" rx="226" ry="153" fill="url(#diagram-halo)" />
          <path d="M235 14v310M37 179h396" stroke="#315078" strokeOpacity=".55" strokeDasharray="2 6" />
          <path d="M64 80h46l29 12m192 87 28-12h44m-72 99 28 12h44" fill="none" stroke="#55799f" strokeOpacity=".6" />
          <circle cx="64" cy="80" r="3" fill="#7eacdc" /><circle cx="403" cy="167" r="3" fill="#7eacdc" /><circle cx="403" cy="278" r="3" fill="#7eacdc" />
          <path d="M126 92v174m218-174v174" stroke="#436e9e" strokeDasharray="4 7" opacity=".75" />
          {[...planes].reverse().map(({ key, y }) => (
            <g key={key} transform={`translate(235 ${y})`}>
              <g className={key === active ? 'layer-plane is-active' : 'layer-plane'}>
                <path className="plane-edge" d="M-131 0 0 55 131 0v10L0 65l-131-55Z" />
                <path className="plane-face" d="M0-55 131 0 0 55-131 0Z" />
                <path d="M0-55 131 0 0 55-131 0Z" fill="url(#plane-grid)" />
                <path className="plane-inner" d="M0-32 78 0 0 32-78 0Z" fill="none" />
                <path className="plane-circuit" d="m-44-15 30 13h28l30 13m-60-27 16-7 21 9m-38 31L0 24l27-11" fill="none" />
                <circle className="plane-circuit-node" cx="-44" cy="-15" r="3" /><circle className="plane-circuit-node" cx="44" cy="11" r="3" />
                <path d="M0 55v10" stroke="#6097d4" opacity=".7" />
              </g>
            </g>
          ))}
        </m.svg>
      </div>
      <div className="system-controls">
        <div className="system-buttons" role="group" aria-label="Choose a system layer">
          {systemLayers.map(layer => <button key={layer.key} type="button" aria-pressed={active === layer.key} onClick={() => setActive(layer.key)}>{layer.name}</button>)}
        </div>
        <p className="layer-description" aria-live="polite">{selected.description}</p>
      </div>
    </div>
  )
}

export function ProjectArtwork({ kind }) {
  const maintenance = kind === 'maintenance'
  return (
    <figure className={`project-art project-art--${kind}`}>
      <div className="art-content" aria-hidden="true">
        {maintenance ? (
          <svg viewBox="0 0 520 190" focusable="false">
            <defs>
              <linearGradient id="sensor-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#458dff" stopOpacity=".28" /><stop offset="1" stopColor="#458dff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M24 42h472M24 80h472M24 118h472M24 156h472M67 26v135m55-135v135m55-135v135m55-135v135m55-135v135m55-135v135m55-135v135m55-135v135" stroke="#203953" strokeWidth="1" />
            <path d="M24 134 44 124 65 130 83 106 101 111 120 90 139 119 159 114 179 124 199 94 218 108 238 81 256 97 276 88 296 112 315 103 337 38 353 77 370 69 389 109 407 88 425 101 443 82 462 92 479 74 496 85V157H24Z" fill="url(#sensor-fill)" />
            <path d="M24 134 44 124 65 130 83 106 101 111 120 90 139 119 159 114 179 124 199 94 218 108 238 81 256 97 276 88 296 112 315 103 337 38 353 77 370 69 389 109 407 88 425 101 443 82 462 92 479 74 496 85" stroke="#7fb9ff" strokeWidth="2.3" strokeLinejoin="round" fill="none" />
            <path d="M24 147 49 143 75 148 98 138 123 144 150 135 177 141 202 137 223 129 248 137 270 130 294 137 320 126 347 138 373 126 397 135 423 127 450 139 473 127 496 132" stroke="#447fa5" strokeWidth="1.4" fill="none" />
            <path d="M337 38v121" stroke="#f2be81" strokeOpacity=".65" strokeDasharray="4 6" />
            <circle cx="337" cy="38" r="11" fill="#edaf6f" fillOpacity=".17" />
            <circle cx="337" cy="38" r="4" fill="#ffce99" />
          </svg>
        ) : (
          <svg viewBox="0 0 520 190" focusable="false">
            <path d="M25 95h470m-382 0 35-32h57m-92 32 35 32h57m111-64h57l35 32m-92 32h57l35-32" stroke="#557eaf" strokeWidth="1.5" strokeDasharray="4 5" fill="none" />
            <path d="M110 95h93m113 0h91" stroke="#6d9dd7" strokeWidth="2" />
            <rect x="38" y="56" width="75" height="77" rx="8" fill="#111f35" stroke="#35577f" />
            <path d="M62 76h18l10 10v25H62Zm18 0v11h10m-20 7h12m-12 8h12" fill="none" stroke="#89b6ed" strokeWidth="2" strokeLinejoin="round" />
            <rect x="203" y="45" width="114" height="99" rx="10" fill="#162942" stroke="#6199e1" strokeWidth="1.4" />
            <path d="m260 65 31 17-31 17-31-17Zm-31 31 31 17 31-17m-62 14 31 17 31-17" fill="none" stroke="#90c2ff" strokeWidth="2" strokeLinejoin="round" />
            <rect x="407" y="56" width="75" height="77" rx="8" fill="#111f35" stroke="#35577f" />
            <path d="M427 80h35v23h-19l-9 7v-7h-7Zm8 8h19m-19 6h14" fill="none" stroke="#89b6ed" strokeWidth="2" strokeLinejoin="round" />
            {[[148,63],[148,127],[373,63],[373,127],[163,95],[356,95]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill="#89b6ed" />)}
          </svg>
        )}
      </div>
      <figcaption>{maintenance ? 'Illustrative sensor stream' : 'Illustrative retrieval workflow'}</figcaption>
    </figure>
  )
}

export function Architecture({ id, steps, title }) {
  const [selected, setSelected] = useState(0)

  return (
    <div className="architecture-panel">
      <h4 id={`${id}-architecture`}>{title}</h4>
      <p className="architecture-help">Select a stage to see what it does.</p>
      <ol className="architecture-flow" aria-labelledby={`${id}-architecture`}>
        {steps.map((step, index) => {
          const Icon = icons[step.icon]
          return (
            <li key={step.title}>
              <button type="button" aria-controls={`${id}-stage-detail`} aria-pressed={index === selected} onClick={() => setSelected(index)}>
                <Icon size={17} aria-hidden="true" /><span>{step.title}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <p className="architecture-detail" id={`${id}-stage-detail`} aria-live="polite"><strong>{steps[selected].title}</strong><span>{steps[selected].detail}</span></p>
    </div>
  )
}
