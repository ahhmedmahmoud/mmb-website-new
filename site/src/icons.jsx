// Truck-themed line icons (48×48). Accent shapes use var(--y); everything else is currentColor.
// Wheels carry .wh (spin on hover) and chevrons .cv (slide on hover).

const Wheel = ({ x, y = 38, r = 3.6 }) => (
  <g className="wh" style={{ transformOrigin: `${x}px ${y}px` }}>
    <circle cx={x} cy={y} r={r} fill="var(--bg)" />
    <circle cx={x} cy={y} r={r} />
    <path d={`M${x - r + 1} ${y}h${2 * r - 2}`} />
  </g>
)

const Truck = ({ dx = 0, dy = 0, s = 1, load = 'chev' }) => (
  <g transform={`translate(${dx} ${dy}) scale(${s})`}>
    <rect x="3" y="15" width="28" height="18" rx="2" />
    {load === 'chev' && (
      <g className="cv">
        <path d="M14 19h3.5l3.5 5-3.5 5H14l3.5-5z" fill="var(--y)" stroke="none" />
        <path d="M20 19h3.5l3.5 5-3.5 5H20l3.5-5z" fill="currentColor" stroke="none" />
      </g>
    )}
    <path d="M31 21h7l5 6v6H31z" />
    <path d="M34 23h4l2.6 3.4H34z" fill="var(--y)" stroke="none" />
    <path d="M2 33h43" />
    <Wheel x={10} /><Wheel x={18} /><Wheel x={38} />
  </g>
)

const I = {
  container: <Truck />,
  fleet: (<><Truck dx={8} dy={-8} s={0.78} load="none" /><Truck dx={0} dy={4} s={0.82} /></>),
  gps: (
    <>
      <Truck dy={4} s={0.9} />
      <path d="M33 4a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6z" fill="var(--y)" />
      <circle cx="33" cy="10" r="2" fill="var(--bg)" />
    </>
  ),
  shield: (
    <>
      <path d="M24 4 8 10v11c0 10 7 18 16 22 9-4 16-12 16-22V10z" />
      <path d="M24 9 13 13v8c0 7 5 13 11 16z" fill="var(--y)" stroke="none" opacity=".9" />
      <path d="m17 23 5 5 9-10" strokeWidth="3" />
    </>
  ),
  sla: (
    <>
      <path d="M10 4h20l8 8v32H10z" />
      <path d="M30 4v8h8" />
      <path d="M15 20h18M15 26h18M15 32h10" />
      <circle cx="34" cy="36" r="8" fill="var(--y)" />
      <path d="M34 32v4l3 2" stroke="#0b0b0c" />
    </>
  ),
  port: (
    <>
      <path d="M8 44V8h4v36M12 10h28M12 10l10 8M36 10v10" />
      <rect x="30" y="20" width="12" height="7" fill="var(--y)" />
      <rect x="18" y="34" width="12" height="8" /><rect x="31" y="34" width="12" height="8" fill="var(--y)" />
      <path d="M2 44h44" />
    </>
  ),
  road: (
    <>
      <path d="M18 44 22 4M30 44 26 4" />
      <path d="M24 8v4M24 18v5M24 29v6" stroke="var(--y)" strokeWidth="3" />
      <path d="M2 44h44" />
      <rect x="31" y="26" width="13" height="10" rx="1.5" fill="var(--y)" />
      <circle cx="35" cy="38" r="2" /><circle cx="41" cy="38" r="2" />
    </>
  ),
  factory: (
    <>
      <path d="M4 44V22l10 6v-6l10 6v-6l10 6V8h8v36z" />
      <path d="M34 14h8" stroke="var(--y)" strokeWidth="3" />
      <rect x="10" y="34" width="6" height="10" fill="var(--y)" /><rect x="22" y="34" width="6" height="5" />
    </>
  ),
  back: (
    <>
      <Truck dy={6} s={0.85} />
      <path d="M8 10a16 16 0 0 1 28-2" stroke="var(--y)" strokeWidth="3" />
      <path d="m36 2 1 7-7 0" stroke="var(--y)" strokeWidth="3" />
    </>
  ),
  network: (
    <>
      <circle cx="10" cy="12" r="4" /><circle cx="38" cy="12" r="4" /><circle cx="10" cy="38" r="4" /><circle cx="38" cy="38" r="4" />
      <circle cx="24" cy="25" r="6" fill="var(--y)" />
      <path d="M13 15l7 6M35 15l-7 6M13 35l7-6M35 35l-7-6" strokeDasharray="2 3" />
    </>
  ),
  noTruck: (
    <>
      <Truck load="none" />
      <path d="M8 6l32 32" stroke="#ff6b5a" strokeWidth="3" />
    </>
  ),
  mmb: (
    <>
      <Truck />
      <circle cx="40" cy="9" r="7" fill="var(--y)" />
      <path d="m36.5 9 2.5 2.5 4.5-5" stroke="#0b0b0c" strokeWidth="2.4" />
    </>
  ),
  globe: (
    <>
      <circle cx="20" cy="20" r="15" />
      <path d="M5 20h30M20 5c5 5 5 25 0 30M20 5c-5 5-5 25 0 30" />
      <rect x="26" y="30" width="18" height="11" rx="1.5" fill="var(--y)" />
      <circle cx="30" cy="43" r="2" /><circle cx="40" cy="43" r="2" />
    </>
  ),
  warehouse: (
    <>
      <path d="M4 18 24 6l20 12v26H4z" />
      <rect x="12" y="26" width="10" height="9" fill="var(--y)" /><rect x="26" y="26" width="10" height="9" />
      <rect x="19" y="35" width="10" height="9" />
    </>
  ),
  shipIn: (
    <>
      <path d="M4 32h40l-5 9H9z" />
      <rect x="10" y="22" width="9" height="10" fill="var(--y)" /><rect x="20" y="22" width="9" height="10" />
      <path d="M36 6v18m-6-6 6 6 6-6" stroke="var(--y)" strokeWidth="3" />
    </>
  ),
  shipOut: (
    <>
      <path d="M4 32h40l-5 9H9z" />
      <rect x="10" y="22" width="9" height="10" /><rect x="20" y="22" width="9" height="10" fill="var(--y)" />
      <path d="M36 24V6m-6 6 6-6 6 6" stroke="var(--y)" strokeWidth="3" />
    </>
  ),
  basket: (
    <>
      <path d="M6 18h36l-4 24H10z" />
      <path d="M14 18l6-12M34 18 28 6" />
      <rect x="15" y="24" width="8" height="12" fill="var(--y)" /><rect x="26" y="24" width="8" height="12" />
    </>
  ),
  phone: (
    <>
      <rect x="14" y="3" width="20" height="42" rx="4" />
      <path d="M21 39h6" />
      <path d="M19 14h10M19 20h10M19 26h6" stroke="var(--y)" strokeWidth="3" />
    </>
  ),
  pickup: (
    <>
      <path d="M6 4h36M24 4v8" />
      <rect x="12" y="12" width="24" height="10" fill="var(--y)" />
      <path d="M24 26v4m-4-4 4 4 4-4" />
      <Truck dy={10} s={0.85} load="none" />
    </>
  ),
  pin: (
    <>
      <path d="M24 4a12 12 0 0 0-12 12c0 9 12 26 12 26s12-17 12-26A12 12 0 0 0 24 4z" fill="var(--y)" />
      <circle cx="24" cy="16" r="4.5" fill="var(--bg)" />
      <path d="M8 44h32" strokeDasharray="3 3" />
    </>
  ),
  wheel: (
    <>
      <circle cx="24" cy="24" r="19" />
      <circle cx="24" cy="24" r="6" fill="var(--y)" />
      <path d="M5 22h13M30 22h13M24 30v13" strokeWidth="3" />
    </>
  ),
  wrench: (
    <>
      <path d="M30 6a10 10 0 0 0-9 14L6 35l7 7 15-15a10 10 0 0 0 14-9l-6 6-6-2-2-6z" />
      <circle cx="10" cy="38" r="2" fill="var(--y)" />
    </>
  ),
  gauge: (
    <>
      <path d="M6 34a18 18 0 1 1 36 0" />
      <path d="M24 34 34 18" stroke="var(--y)" strokeWidth="3.5" />
      <circle cx="24" cy="34" r="3.5" fill="var(--y)" />
      <path d="M10 34h4M34 34h4M24 16v4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 44h40M8 44V8" />
      <rect x="13" y="28" width="7" height="16" /><rect x="23" y="18" width="7" height="26" fill="var(--y)" /><rect x="33" y="10" width="7" height="34" />
    </>
  ),
  share: (
    <>
      <circle cx="12" cy="24" r="6" /><circle cx="36" cy="10" r="6" fill="var(--y)" /><circle cx="36" cy="38" r="6" />
      <path d="m17 21 14-8M17 27l14 8" />
    </>
  ),
  api: (
    <>
      <path d="m16 14-10 10 10 10M32 14l10 10-10 10" />
      <path d="m27 8-6 32" stroke="var(--y)" strokeWidth="3.5" />
    </>
  ),
  map: (
    <>
      <path d="M4 10l12-5 16 5 12-5v33l-12 5-16-5-12 5z" />
      <path d="M16 5v33M32 10v33" />
      <path d="M8 30c6-2 6-12 14-10s8 8 18 2" stroke="var(--y)" strokeWidth="3" />
    </>
  ),
  history: (
    <>
      <circle cx="26" cy="24" r="17" />
      <path d="M26 14v10l7 5" stroke="var(--y)" strokeWidth="3" />
      <path d="M4 22l5 5 5-5" />
    </>
  ),
  eye: (
    <>
      <path d="M2 24s8-14 22-14 22 14 22 14-8 14-22 14S2 24 2 24z" />
      <circle cx="24" cy="24" r="7" fill="var(--y)" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
    </>
  ),
  target: (
    <>
      <circle cx="24" cy="24" r="19" /><circle cx="24" cy="24" r="11" />
      <circle cx="24" cy="24" r="4" fill="var(--y)" />
    </>
  ),
  handshake: (
    <>
      <path d="M4 16l8-4 10 6 4-2 10 4 8-4v14l-8 4-10 8-4-2-10-6-8-2z" />
      <path d="M22 18l-6 6 4 4 8-6" stroke="var(--y)" strokeWidth="3" />
    </>
  ),
  bolt: (
    <>
      <path d="M28 2 8 28h14l-4 18 22-28H26z" fill="var(--y)" />
    </>
  ),
  check: (
    <>
      <circle cx="24" cy="24" r="19" fill="var(--y)" stroke="none" />
      <path d="m15 24 6 6 12-13" stroke="#0b0b0c" strokeWidth="3.5" />
    </>
  ),
}

export const Icon = ({ name, size = 48, className = '' }) => (
  <svg className={`ico ${className}`} width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {I[name] || I.container}
  </svg>
)

// Route-based icon picks for content arrays
export const ICONS = {
  services: ['container', 'fleet', 'gps', 'shield', 'sla', 'globe', 'chart'],
  scenes: ['port', 'road', 'factory', 'back'],
  compare: ['network', 'noTruck', 'mmb'],
  why: ['mmb', 'eye', 'shield', 'sla', 'target', 'api', 'shield'],
  industries: ['globe', 'warehouse', 'shipIn', 'factory', 'basket', 'warehouse'],
  industryPages: ['globe', 'warehouse', 'shipIn', 'shipOut', 'factory', 'basket', 'warehouse'],
  steps: ['phone', 'sla', 'pickup', 'pin'],
  stats: ['mmb', 'gps', 'container', 'sla'],
}
