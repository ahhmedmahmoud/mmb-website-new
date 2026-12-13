import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Reveal, Chevrons, Eyebrow, Arrow, ease } from '../ui'
import ContactPage from './Contact'
import { Icon, ICONS } from '../icons'
import { Count, ContainerShowcase } from '../components'
import { content } from '../i18n'
import { useLang } from '../i18n'
import { submitLead } from '../lib/lead'

const KEYS = [
  [/GPS|تتبّع|لايف|Live|location|مكان|Track/i, 'gps'], [/تأمين|Insur|أمان|Safety|cover/i, 'shield'],
  [/SLA|عقد|Contract|مواعيد|timing|Commit/i, 'sla'], [/أسطول|Fleet|سعة|capacity/i, 'fleet'],
  [/سواق|driver|اختيار|Selection|وشوش|faces/i, 'wheel'], [/تدريب|Training|تركيز|Focus|مهمة|Mission/i, 'target'],
  [/صيانة|maintenance/i, 'wrench'], [/تحكّم|control|مرونة|Flex|مستوى|standard/i, 'gauge'],
  [/تقارير|report|مؤشرات|KPI|أداء/i, 'chart'], [/مشاركة|Share/i, 'share'], [/API/, 'api'],
  [/تاريخ|History/i, 'history'], [/خريطة|map|مسارات|routes/i, 'map'], [/إنذار|warning/i, 'bolt'],
  [/وضوح|Transpar|رؤية|Vision|حالة|status/i, 'eye'], [/مسؤولية|Accountab|تواصل|communic/i, 'handshake'],
  [/بنحجز|book ahead|حجز/i, 'phone'], [/مقاول|contractor/i, 'container'], [/متابعة|Watched|Monitor/i, 'pin'],
]
const iconFor = (txt, fallback = 'container') => (KEYS.find(([re]) => re.test(txt)) || [0, fallback])[1]


const n2 = (i) => String(i + 1).padStart(2, '0')

function HeroVisual({ variant = 0 }) {
  if (variant === 1) return <RouteVisual />
  if (variant === 2) return <PortalVisual />
  return <TruckVisual />
}

function TruckVisual() {
  return (
    <motion.div className="hero-visual tv-truck" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.25 }}>
      <svg viewBox="0 0 520 380" xmlns="http://www.w3.org/2000/svg" aria-label="Container truck">
        <defs>
          <linearGradient id="gRoad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#111" /><stop offset="1" stopColor="#1b1b1e" />
          </linearGradient>
        </defs>
        <rect x="0" y="260" width="520" height="80" fill="url(#gRoad)" />
        <path d="M0 300 h520" stroke="#2a2a2e" strokeWidth="2" strokeDasharray="14 10" />
        {[60, 160, 260, 360, 460].map((x, i) => (
          <circle key={i} cx={x} cy={325} r="2.5" fill="#f5f80b" opacity={0.6} />
        ))}
        <g transform="translate(90,120)">
          <rect x="0" y="40" width="240" height="120" fill="#232326" stroke="#f5f80b" strokeWidth="2" rx="6" />
          <rect x="0" y="40" width="240" height="40" fill="#f5f80b" opacity="0.95" />
          <text x="120" y="120" textAnchor="middle" fill="#fff" fontFamily="monospace" fontSize="22" fontWeight="800" letterSpacing="2">MMB</text>
          <text x="120" y="150" textAnchor="middle" fill="#9a9a9e" fontFamily="monospace" fontSize="10" letterSpacing="2">40ft · FCL</text>
          <rect x="245" y="60" width="90" height="100" fill="#2d2d31" stroke="#444" rx="6" />
          <rect x="255" y="72" width="70" height="30" fill="#0e0e10" rx="2" />
          <rect x="255" y="110" width="30" height="8" fill="#f5f80b" />
          <circle cx="40" cy="170" r="22" fill="#111" stroke="#333" strokeWidth="2" /><circle cx="40" cy="170" r="10" fill="#1d1d1f" />
          <circle cx="290" cy="170" r="22" fill="#111" stroke="#333" strokeWidth="2" /><circle cx="290" cy="170" r="10" fill="#1d1d1f" />
        </g>
        <g transform="translate(360,80)">
          <circle cx="0" cy="0" r="28" fill="none" stroke="#f5f80b" strokeWidth="2" opacity="0.4" />
          <circle cx="0" cy="0" r="18" fill="none" stroke="#f5f80b" strokeWidth="2" opacity="0.7" />
          <circle cx="0" cy="0" r="6" fill="#f5f80b" />
          <text x="0" y="-42" textAnchor="middle" fill="#f5f80b" fontFamily="monospace" fontSize="10" fontWeight="700" letterSpacing="2">LIVE GPS</text>
        </g>
      </svg>
    </motion.div>
  )
}

function RouteVisual() {
  return (
    <motion.div className="hero-visual tv-route" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.25 }}>
      <svg viewBox="0 0 520 380" xmlns="http://www.w3.org/2000/svg" aria-label="Route">
        <rect x="20" y="20" width="480" height="340" fill="#111114" stroke="#2a2a2e" rx="14" />
        <g opacity="0.3">
          {[0,1,2,3,4,5,6,7].map(i => <line key={i} x1={20+i*60} y1="20" x2={20+i*60} y2="360" stroke="#2a2a2e" />)}
          {[0,1,2,3,4,5].map(i => <line key={i} x1="20" y1={20+i*60} x2="500" y2={20+i*60} stroke="#2a2a2e" />)}
        </g>
        <path d="M60 280 C 140 280, 180 160, 260 140 S 400 220, 460 100" fill="none" stroke="#3a3a3e" strokeWidth="6" />
        <path d="M60 280 C 140 280, 180 160, 260 140 S 400 220, 460 100" fill="none" stroke="#f5f80b" strokeWidth="3" strokeDasharray="6 6" />
        <g>
          <circle cx="60" cy="280" r="10" fill="#f5f80b" /><circle cx="60" cy="280" r="4" fill="#0a0a0a" />
          <text x="60" y="310" textAnchor="middle" fill="#9a9a9e" fontFamily="monospace" fontSize="10" fontWeight="700" letterSpacing="2">ALEX</text>
        </g>
        <g>
          <circle cx="460" cy="100" r="10" fill="#fff" /><circle cx="460" cy="100" r="4" fill="#0a0a0a" />
          <text x="460" y="88" textAnchor="middle" fill="#9a9a9e" fontFamily="monospace" fontSize="10" fontWeight="700" letterSpacing="2">6 OCT</text>
        </g>
        <g transform="translate(260,140)">
          <rect x="-28" y="-14" width="56" height="28" fill="#f5f80b" rx="4" />
          <text x="0" y="5" textAnchor="middle" fill="#0a0a0a" fontFamily="monospace" fontSize="11" fontWeight="800">MMB</text>
        </g>
        <g transform="translate(40,40)">
          <rect x="0" y="0" width="150" height="48" fill="#1a1a1d" stroke="#2a2a2e" rx="6" />
          <text x="10" y="18" fill="#9a9a9e" fontFamily="monospace" fontSize="9" letterSpacing="2">TRIP · MMB-2041</text>
          <text x="10" y="36" fill="#f5f80b" fontFamily="monospace" fontSize="11" fontWeight="800">IN TRANSIT · ETA 14:20</text>
        </g>
      </svg>
    </motion.div>
  )
}

function PortalVisual() {
  return (
    <motion.div className="hero-visual tv-portal" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.25 }}>
      <svg viewBox="0 0 520 380" xmlns="http://www.w3.org/2000/svg" aria-label="Client portal">
        <rect x="20" y="20" width="480" height="340" fill="#111114" stroke="#2a2a2e" rx="14" />
        <rect x="20" y="20" width="480" height="40" fill="#1a1a1d" />
        <circle cx="40" cy="40" r="5" fill="#f5f80b" /><circle cx="58" cy="40" r="5" fill="#333" /><circle cx="76" cy="40" r="5" fill="#333" />
        <text x="260" y="45" textAnchor="middle" fill="#9a9a9e" fontFamily="monospace" fontSize="10" letterSpacing="2">MMB · CLIENT PORTAL</text>
        {[[40,80,'ACTIVE','12'],[180,80,'ON-TIME','98%'],[320,80,'INSURED','100%']].map(([x,y,l,v],i)=>(
          <g key={i} transform={`translate(${x},${y})`}>
            <rect x="0" y="0" width="128" height="68" fill="#1a1a1d" stroke="#2a2a2e" rx="8" />
            <text x="14" y="26" fill="#9a9a9e" fontFamily="monospace" fontSize="9" letterSpacing="2">{l}</text>
            <text x="14" y="52" fill="#f5f80b" fontFamily="monospace" fontSize="22" fontWeight="800">{v}</text>
          </g>
        ))}
        <g transform="translate(40,170)">
          <rect x="0" y="0" width="440" height="160" fill="#1a1a1d" stroke="#2a2a2e" rx="8" />
          {[[20,30,'MMB-2041','40ft · ALEX → 6 OCT','IN TRANSIT'],
            [20,70,'MMB-2039','20ft · SOKHNA → OBOUR','DELIVERED'],
            [20,110,'MMB-2037','40ft · ALEX → NASR CITY','LOADING']].map(([x,y,id,rt,st],i)=>(
            <g key={i} transform={`translate(${x},${y})`}>
              <text x="0" y="12" fill="#fff" fontFamily="monospace" fontSize="11" fontWeight="700">{id}</text>
              <text x="90" y="12" fill="#9a9a9e" fontFamily="monospace" fontSize="10">{rt}</text>
              <rect x="320" y="0" width="80" height="18" fill="#2a2a2e" rx="3" />
              <text x="360" y="13" textAnchor="middle" fill={st==='DELIVERED'?'#6ac77e':'#f5f80b'} fontFamily="monospace" fontSize="9" fontWeight="700">{st}</text>
            </g>
          ))}
        </g>
      </svg>
    </motion.div>
  )
}

let heroCount = 0
function PageHero({ b }) {
  const { theme, lang } = useLang()
  const [variant] = useState(() => heroCount++ % 3)
  return (
    <section className="p-hero has-visual">
      <div className="p-hero-chev" aria-hidden="true"><Chevrons /></div>
      <div className="container p-hero-inner">
        <div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}><Eyebrow>{b.eyebrow}</Eyebrow></motion.div>
          <h1 className="p-title">
            <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.15 }}>{b.title}</motion.span>
          </h1>
          {b.body && <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.35 }}>{b.body}</motion.p>}
          {b.cta && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.45 }}>
              <Link to={b.cta[1]} className="btn btn-y p-hero-btn">{b.cta[0]}<Arrow /></Link>
            </motion.div>
          )}
        </div>
        <HeroVisual variant={variant} />
      </div>
    </section>
  )
}

const Head = ({ b, i = 0 }) => (
  <>
    {b.eyebrow && <Reveal><Eyebrow>{b.eyebrow}</Eyebrow></Reveal>}
    {b.title && <Reveal as="h2" className="h2 wide" i={i + 1}>{b.title}</Reveal>}
    {b.body && typeof b.body === 'string' && <Reveal as="p" className="lead" i={i + 2}>{b.body}</Reveal>}
  </>
)

function Cards({ b }) {
  const cols = b.cols || 3
  return (
    <section className="section">
      <div className="container">
        <Head b={b} />
        <div className={`cards cols-${cols}`}>
          {b.items.map(([k, d], i) => (
            <Reveal key={k} i={i} className="card">
              <div className="card-top"><Icon name={iconFor(k + ' ' + d)} size={46} /><span className="card-n">{n2(i)}</span></div>
              <h3>{k}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Links({ b }) {
  return (
    <section className="section tight">
      <div className="container">
        <Reveal as="h2" className="h3-title">{b.title}</Reveal>
        <ul className="link-list">
          {b.items.map(([k, d, href], i) => (
            <Reveal as="li" key={href} i={i}>
              <Link to={href} className="link-row">
                <span className="lr-ico"><Icon name={href.startsWith('/services') ? ICONS.services[i] : ICONS.industryPages[i]} size={40} /></span>
                <span className="lr-k">{k}</span>
                <span className="lr-d">{d}</span>
                <Arrow />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Checks({ b, ui }) {
  return (
    <section className="section checks-sec">
      <div className="container checks-grid">
        <div><Head b={b} /></div>
        <div>
          <ul className="checks">
            {b.items.map((k, i) => <Reveal as="li" key={k} i={i}><span>✓</span>{k}</Reveal>)}
          </ul>
          {b.fits && <Reveal as="p" className="fits"><b>{ui.fits}:</b> {b.fits}</Reveal>}
        </div>
      </div>
    </section>
  )
}

function Problem({ b, ui }) {
  return (
    <section className="problem-band">
      <div className="container">
        <Reveal as="p" className="pb-label">✕ {ui.problem}</Reveal>
        <Reveal as="p" className="pb-text" i={1}>{b.text}</Reveal>
      </div>
    </section>
  )
}

function Pains({ b, ui }) {
  return (
    <section className="section tight">
      <div className="container">
        <Reveal><Eyebrow>{ui.pains}</Eyebrow></Reveal>
        <div className="pains">
          {b.items.map((k, i) => (
            <Reveal key={k} i={i} className="pain"><Icon name="noTruck" size={40} /><p>{k}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Split({ b }) {
  return (
    <section className="section">
      <div className="container about-grid">
        <div>
          <Reveal><Eyebrow>{b.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2" i={1}>{b.title}</Reveal>
        </div>
        <div>{b.body.map((p, i) => <Reveal as="p" key={i} className="lead" i={i + 2}>{p}</Reveal>)}</div>
      </div>
    </section>
  )
}

function Faq({ b, ui }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="section tight">
      <div className="container faq-wrap">
        <Reveal as="h2" className="h3-title">{ui.faq}</Reveal>
        <div className="faq">
          {b.items.map(([q, a], i) => (
            <Reveal key={q} i={i} className={`faq-item ${open === i ? 'is-open' : ''}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {q}<span className="faq-plus" aria-hidden="true" />
              </button>
              <motion.div initial={false} animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.4, ease }} style={{ overflow: 'hidden' }}>
                <p>{a}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Related({ b, ui, data }) {
  const svc = data['/services'].blocks.find((x) => x.type === 'links').items
  return (
    <section className="section tight">
      <div className="container">
        <Reveal as="h2" className="h3-title">{ui.related}</Reveal>
        <div className="related">
          {b.items.map((idx, i) => {
            const [k, d, href] = svc[idx]
            return (
              <Reveal as="div" key={href} i={i}>
                <Link to={href} className="rel-card"><Icon name={ICONS.services[idx]} size={46} /><h3>{k}</h3><p>{d}</p><Arrow /></Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Table({ b }) {
  return (
    <section className="section">
      <div className="container">
        <Head b={b} />
        <Reveal className="table-wrap" i={2}>
          <table className="cmp">
            <thead><tr>{b.head.map((h, i) => <th key={i} className={i === 3 ? 'is-us' : ''}>{h}</th>)}</tr></thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i} className={i === 3 ? 'is-us' : ''}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}

function Quote({ b }) {
  return (
    <section className="section tight">
      <div className="container">
        <Reveal as="figure" className="pull">
          <blockquote>«{b.text}»</blockquote>
          <figcaption>— {b.by}</figcaption>
        </Reveal>
      </div>
    </section>
  )
}

function Timeline({ b }) {
  return (
    <section className="section">
      <div className="container">
        <Head b={b} />
        <div className="tl">
          {b.items.map(([k, d], i) => (
            <Reveal key={k} i={i} className={`tl-item ${i === 0 ? 'is-now' : ''}`}>
              <Chevrons /><h3>{k}</h3><p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Statement({ b }) {
  const lines = (b.text || '').split('\n')
  return (
    <section className="statement">
      <div className="container st-inner">
        {b.eyebrow && <Reveal><p className="eyebrow"><Chevrons />{b.eyebrow}</p></Reveal>}
        {b.note && <Reveal as="p" className="st-note">{b.note}</Reveal>}
        <Reveal as="p" className="st-text" i={1}>
          {lines.map((ln, i) => (
            <span key={i} style={{ display: 'block' }}>{ln}</span>
          ))}
        </Reveal>
        {b.link && <Reveal i={2}><Link to={b.link[1]} className="link">{b.link[0]}<Arrow /></Link></Reveal>}
      </div>
    </section>
  )
}

function ContainersBlock() {
  const { lang, theme } = useLang()
  return <ContainerShowcase c={content[lang].containers} theme={theme} />
}

function Stats({ b }) {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {b.items.map(([n, l], i) => (
          <Reveal key={i} i={i} className="stat"><span className="stat-n"><Count value={n} /></span><span className="stat-l">{l}</span></Reveal>
        ))}
      </div>
    </section>
  )
}

function Tracker({ b }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(3); return }
    const id = setInterval(() => setStep((s) => (s + 1) % b.items.length), 2200)
    return () => clearInterval(id)
  }, [b.items.length])
  const pct = (step / (b.items.length - 1)) * 100
  return (
    <section className="section tracker-sec">
      <div className="container">
        <Head b={b} />
        <Reveal className="tracker" i={2}>
          <div className="tk-map" aria-hidden="true">
            <svg viewBox="0 0 400 160" preserveAspectRatio="none">
              <path id="tkroute" d="M20 130 C 120 130, 120 30, 220 40 S 330 120, 380 30" fill="none" stroke="#2a2a2e" strokeWidth="6" />
              <path d="M20 130 C 120 130, 120 30, 220 40 S 330 120, 380 30" fill="none" stroke="#f5f80b" strokeWidth="3" pathLength="100" strokeDasharray="100" style={{ strokeDashoffset: 100 - pct, transition: 'stroke-dashoffset 1.2s cubic-bezier(.22,1,.36,1)' }} />
              <circle cx="20" cy="130" r="7" fill="#f5f80b" /><circle cx="380" cy="30" r="7" fill="#eee" />
            </svg>
            <span className="tk-label a">ALEX</span><span className="tk-label b">6 OCT</span>
            <span className="tk-id">MMB-2041 · 40ft</span>
          </div>
          <ol className="tk-steps">
            {b.items.map(([k, d], i) => (
              <li key={k} className={i < step ? 'done' : i === step ? 'now' : ''}>
                <span className="tk-dot">{i < step ? '✓' : i + 1}</span>
                <div><b>{k}</b><p>{d}</p></div>
              </li>
            ))}
          </ol>
          <p className="tc-sample">{b.sample}</p>
        </Reveal>
      </div>
    </section>
  )
}

function Posts({ b }) {
  const [cat, setCat] = useState(0)
  const list = cat === 0 ? b.items : b.items.filter((p) => p[0] === b.cats[cat])
  return (
    <section className="section tight">
      <div className="container">
        <div className="cats" role="tablist">
          {b.cats.map((c, i) => <button key={c} role="tab" aria-selected={cat === i} className={cat === i ? 'is-on' : ''} onClick={() => setCat(i)}>{c}</button>)}
        </div>
        <motion.div layout className="posts">
          <AnimatePresence mode="popLayout">
            {list.map(([c, k, href], i) => {
              const inner = (
                <>
                  <div className={`post-img c${i % 3}`}><Icon name={['sla', 'pickup', 'container', 'port', 'noTruck', 'sla', 'gps', 'shipOut', 'fleet'][b.items.findIndex((x) => x[1] === k) % 9]} size={110} />{!href && <span className="soon">{b.soon}</span>}</div>
                  <span className="post-cat">{c}</span>
                  <h3>{k}</h3>
                  {href && <span className="link">{b.read}<Arrow /></span>}
                </>
              )
              return (
                <motion.div layout key={k} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04 } }} exit={{ opacity: 0, scale: 0.96 }}>
                  {href ? <Link to={href} className="post">{inner}</Link> : <div className="post is-soon">{inner}</div>}
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Newsletter({ b }) {
  const [email, setEmail] = useState('')
  const [hp, setHp] = useState('')
  const [state, setState] = useState('idle')
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const submit = async (e) => {
    e.preventDefault()
    if (!valid) return
    setState('sending')
    try {
      await submitLead({ type: 'newsletter', email, website: hp })
      setState('done')
    } catch {
      setState('fail')
    }
  }
  return (
    <section className="newsletter">
      <div className="container nl-inner">
        <Reveal as="h2" className="h3-title">{b.title}</Reveal>
        {state === 'done' ? <p className="nl-ok" role="status">{b.ok}</p> : (
          <form className="nl-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="nl">{b.ph}</label>
            <input id="nl" type="email" dir="ltr" placeholder={b.ph} value={email} onChange={(e) => { setEmail(e.target.value); if (state === 'fail') setState('idle') }} required />
            <label className="hp" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
            <button className="btn btn-y" disabled={!valid || state === 'sending'}>{state === 'sending' ? '…' : b.btn}</button>
          </form>
        )}
        {state === 'fail' && <p className="f-err" role="alert">{b.fail}</p>}
        <p className="nl-note">{b.note}</p>
      </div>
    </section>
  )
}

function Article({ b, ui }) {
  return (
    <article className="article">
      <div className="container art-inner">
        <Link to="/insights" className="back"><Arrow />{ui.back}</Link>
        <motion.p className="post-cat" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{b.cat} · {ui.readTime}: {b.time}</motion.p>
        <motion.h1 className="art-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>{b.title}</motion.h1>
        {b.intro.map((p, i) => <p key={i} className="art-p">{p}</p>)}
        {b.sections.map(([h, p]) => (
          <Reveal key={h} className="art-sec"><h2>{h}</h2><p className="art-p">{p}</p></Reveal>
        ))}
        <Reveal as="p" className="art-outro">{b.outro}</Reveal>
        <Reveal as="aside" className="art-plug"><Chevrons />{b.plug}</Reveal>
      </div>
    </article>
  )
}

function CTA({ b }) {
  return (
    <section className="cta cta-sm">
      <div className="cta-chev" aria-hidden="true"><Chevrons /></div>
      <div className="container cta-inner">
        <Reveal as="h2" className="h2 cta-title">{b.title}</Reveal>
        <Reveal i={1} className="cta-actions"><Link to={b.href} className="btn btn-dark">{b.button}<Arrow /></Link></Reveal>
      </div>
    </section>
  )
}

function Usps({ b }) {
  return (
    <section className="usps">
      <div className="container">
        {b.eyebrow && <Reveal><p className="eyebrow"><Chevrons />{b.eyebrow}</p></Reveal>}
        {b.title && <Reveal i={1}><h2 className="h2 usps-title">{b.title}</h2></Reveal>}
        <div className="usp-strip">
          {b.items.map(([label, desc, ico], i) => (
            <Reveal key={i} i={i + 2} className="usp-cell">
              <span className="usp-icon" aria-hidden="true"><Icon name={ico || iconFor(label, 'fleet')} /></span>
              <h3 className="usp-label">{label}</h3>
              <p className="usp-desc">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Challenge({ b }) {
  return (
    <section className="challenge">
      <div className="container challenge-grid">
        <Reveal className="ch-col ch-market">
          <p className="ch-tag">{b.marketTag || 'في السوق'}</p>
          <h3 className="ch-title">{b.marketTitle}</h3>
          <p className="ch-body">{b.marketBody}</p>
        </Reveal>
        <Reveal i={1} className="ch-col ch-mmb">
          <p className="ch-tag ch-tag-mmb">{b.mmbTag || 'في MMB'}</p>
          <h3 className="ch-title ch-title-mmb">{b.mmbTitle}</h3>
          <p className="ch-body">{b.mmbBody}</p>
        </Reveal>
      </div>
    </section>
  )
}

const map = {
  hero: PageHero, cards: Cards, links: Links, checks: Checks, problem: Problem, pains: Pains, split: Split,
  faq: Faq, related: Related, table: Table, quote: Quote, timeline: Timeline, statement: Statement,
  stats: Stats, tracker: Tracker, containers: ContainersBlock, posts: Posts, newsletter: Newsletter, article: Article, cta: CTA, contact: ContactPage,
  usps: Usps, challenge: Challenge,
}

export default function Blocks({ page, data }) {
  return page.blocks.map((b, i) => {
    const C = map[b.type]
    return C ? <C key={i} b={b} ui={data.ui} data={data} /> : null
  })
}
