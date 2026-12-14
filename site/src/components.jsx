import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ease } from './ui'
import { submitLead } from './lib/lead'

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('mmb-theme') || 'dark' } catch { return 'dark' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('mmb-theme', theme) } catch { /* ignore */ }
  }, [theme])
  return [theme, setTheme]
}

export function ThemeToggle({ theme, setTheme, label }) {
  const dark = theme === 'dark'
  return (
    <button className="theme-toggle" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={label} aria-pressed={dark}>
      <motion.span className="tt-knob" layout transition={{ type: 'spring', stiffness: 500, damping: 32 }}>
        {dark ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" fill="currentColor" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor" /><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        )}
      </motion.span>
    </button>
  )
}

export function Logo({ theme, className = '' }) {
  return <img className={className} src={theme === 'dark' ? '/brand/logo.svg' : '/brand/logo-dark.svg'} alt="MMB for Logistics Services" />
}

/** 2-second brand preloader: logo wipes in, chevrons run, a truck drives the progress road. */
export function Preloader({ theme, onDone }) {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const start = performance.now()
    let id
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1100)
      setPct(Math.round(p * 100))
      if (p < 1) id = requestAnimationFrame(tick)
      else setTimeout(onDone, 150)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [onDone])

  return (
    <motion.div className="preloader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.7, ease }} role="status" aria-label="Loading">
      <div className="pl-center">
        <div className="pl-logo">
          <div className="pl-chevs" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <motion.svg key={i} viewBox="0 0 40 40" animate={{ x: [0, 14, 0], opacity: [0.25, 1, 0.25] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}>
                <path d="M0 0h16l20 20-20 20H0l20-20z" fill={i === 0 ? 'var(--y)' : 'currentColor'} />
              </motion.svg>
            ))}
          </div>
          <motion.div className="pl-word" initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 1.1, ease, delay: 0.15 }}>
            <Logo theme={theme} />
          </motion.div>
        </div>
        <div className="pl-road">
          <div className="pl-fill" style={{ width: `${pct}%` }} />
          <div className="pl-truck" style={{ left: `${pct}%` }}>
            <svg viewBox="0 0 64 30" aria-hidden="true">
              <rect x="0" y="4" width="40" height="18" rx="2" fill="var(--truck)" />
              <path d="M16 6h5l5 7-5 7h-5l5-7z" fill="#f5f80b" /><path d="M24 6h5l5 7-5 7h-5l5-7z" fill="var(--truck-2)" />
              <path d="M42 9h11l7 7v6H42z" fill="var(--truck)" /><path d="M45 11h7l4 5h-11z" fill="#f5f80b" />
              <circle className="pl-w" cx="9" cy="24" r="4.5" fill="#222" stroke="#888" /><circle className="pl-w" cx="19" cy="24" r="4.5" fill="#222" stroke="#888" /><circle className="pl-w" cx="52" cy="24" r="4.5" fill="#222" stroke="#888" />
            </svg>
          </div>
        </div>
        <p className="pl-pct" dir="ltr">{String(pct).padStart(3, '0')}%</p>
      </div>
    </motion.div>
  )
}

/** Chevron curtain that sweeps off the screen each time the route changes. */
export function Curtain({ id, rtl }) {
  const first = useRef(true)
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setShow(true)
    const t = setTimeout(() => setShow(false), 50)
    return () => clearTimeout(t)
  }, [id])
  return (
    <AnimatePresence>
      {show && (
        <motion.div key={id} className="curtain" aria-hidden="true" initial={{ x: '0%' }} exit={{ x: rtl ? '-115%' : '115%' }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}>
          <div className="curtain-panel y" />
          <div className="curtain-panel k" />
          <svg className="curtain-mark" viewBox="0 0 120 40"><path d="M0 0h16l20 20-20 20H0l20-20z" fill="#0b0b0c" /><path d="M40 0h16l20 20-20 20H40l20-20z" fill="#0b0b0c" /><path d="M80 0h16l20 20-20 20H80l20-20z" fill="#0b0b0c" /></svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** True once the element comes within ~600px of the viewport (then stays true). */
export function useNearView(ref, margin = '600px') {
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (near || !ref.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect() } }, { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [near, ref, margin])
  return near
}

export function TruckStageView({ theme, variant = 0, hint }) {
  const ref = useRef(null)
  const near = useNearView(ref)
  useEffect(() => {
    if (!near) return
    let s, dead = false
    import('./scene/TruckStage').then(({ TruckStage }) => {
      if (!dead && ref.current) s = new TruckStage(ref.current, { theme, variant })
    })
    return () => { dead = true; s?.dispose() }
  }, [theme, variant, near])
  return (
    <motion.div className="stage" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease, delay: 0.2 }}>
      <canvas ref={ref} aria-label={hint} />
      {hint && <span className="stage-hint">↔ {hint}</span>}
    </motion.div>
  )
}

/* ---------- Count-up numbers (handles Arabic-Indic digits) ---------- */
const AR = '٠١٢٣٤٥٦٧٨٩'
const toLatin = (s) => s.replace(/[٠-٩]/g, (d) => AR.indexOf(d))
export function Count({ value, duration = 1600 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const arabic = /[٠-٩]/.test(value)
  const parts = useMemo(() => toLatin(value).split(/(\d+)/), [value])
  const [p, setP] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return }
    const start = performance.now()
    let id
    const tick = (now) => {
      const k = Math.min(1, (now - start) / duration)
      setP(1 - Math.pow(1 - k, 3))
      if (k < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [inView, duration])
  const out = parts.map((s) => (/^\d+$/.test(s) ? String(Math.round(+s * p)) : s)).join('')
  return <span ref={ref} aria-label={value}>{arabic ? out.replace(/\d/g, (d) => AR[d]) : out}</span>
}

/* ---------- Animated quick-quote form (shown above the footer) ---------- */
const QF = {
  ar: {
    eyebrow: 'عرض سعر سريع', title: 'شاركنا مسارك.. وتابع الشاحنة وهي تتقدّم.', body: 'مع كل بيان تُدخله تقترب الشاحنة من وجهتك. أرسل طلبك وسنتواصل معك خلال يوم عمل واحد.',
    name: 'الاسم', phone: 'رقم الهاتف المحمول', from: 'من', to: 'إلى', size: 'مقاس الحاوية', sizes: ['٢٠ قدم', '٤٠ قدم'],
    send: 'إرسال الطلب', sending: 'جارٍ الإرسال…', ok: 'تم استلام طلبك ✓', okBody: 'سيتواصل معك فريقنا قريبًا بعرض واضح.', again: 'إرسال طلب آخر',
    err: 'يرجى استكمال البيانات المطلوبة', phoneErr: 'يرجى إدخال رقم صحيح (١١ رقمًا)', sendErr: 'تعذّر الإرسال. حاول مرة أخرى أو اتصل بنا.', full: 'تحتاج إلى تفاصيل أكثر؟ النموذج الكامل', start: 'الميناء', end: 'وجهتك',
  },
  en: {
    eyebrow: 'Commercial enquiry', title: 'Request an initial proposal.', body: 'Provide your route and container size. Our team will respond within one business day.',
    name: 'Full name', phone: 'Mobile number', from: 'Origin', to: 'Destination', size: 'Container size', sizes: ['20 ft', '40 ft'],
    send: 'Submit request', sending: 'Submitting…', ok: 'Request received ✓', okBody: 'Our team will contact you with a defined proposal.', again: 'Submit another request',
    err: 'Please complete the required fields', phoneErr: 'Enter a valid 11-digit number', sendErr: 'The request could not be submitted. Please try again or call us.', full: 'Detailed requirements? Use the full form', start: 'Port', end: 'Destination',
  },
}
export function QuickForm({ lang, Link }) {
  const s = QF[lang]
  const [v, setV] = useState({ name: '', phone: '', from: '', to: '', size: '' })
  const [hp, setHp] = useState('')
  const [state, setState] = useState('idle') // idle | error | fail | sending | done
  const fields = ['name', 'phone', 'from', 'to', 'size']
  const phoneOk = /^01\d{9}$/.test(toLatin(v.phone).replace(/\s/g, ''))
  const filled = fields.filter((k) => (k === 'phone' ? phoneOk : v[k].trim())).length
  const progress = state === 'sending' || state === 'done' ? 1 : filled / fields.length
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (state === 'error' || state === 'fail') setState('idle') }
  const submit = async (e) => {
    e.preventDefault()
    if (filled < fields.length) { setState('error'); return }
    setState('sending')
    try {
      await submitLead({ type: 'quick', website: hp, ...v, phone: toLatin(v.phone).replace(/\s/g, '') })
      setState('done')
    } catch {
      setState('fail')
    }
  }
  const field = (k, type = 'text') => (
    <motion.label className={`qf-field ${v[k] ? 'has' : ''} ${state === 'error' && !(k === 'phone' ? phoneOk : v[k].trim()) ? 'bad' : ''}`} layout>
      <input type={type} value={v[k]} onChange={set(k)} placeholder=" " inputMode={k === 'phone' ? 'tel' : undefined} dir={k === 'phone' ? 'ltr' : undefined} />
      <span>{s[k]}</span>
      <motion.i className="qf-check" initial={false} animate={{ scale: (k === 'phone' ? phoneOk : v[k].trim()) ? 1 : 0 }}>✓</motion.i>
    </motion.label>
  )
  return (
    <section className="qf" aria-labelledby="qf-title">
      <div className="container qf-grid">
        <div className="qf-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>{s.eyebrow}</motion.p>
          <motion.h2 id="qf-title" className="h2" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>{s.title}</motion.h2>
          <motion.p className="lead" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>{s.body}</motion.p>
          <div className="qf-route" aria-hidden="true">
            <span className="qf-end a">{s.start}</span>
            <div className="qf-track">
              <motion.div className="qf-fill" animate={{ scaleX: progress }} transition={{ type: 'spring', stiffness: 80, damping: 16 }} />
              <motion.div className="qf-truck" animate={{ left: `${progress * 100}%`, x: state === 'done' ? 80 : 0, opacity: state === 'done' ? 0 : 1 }} transition={{ type: 'spring', stiffness: 80, damping: 16 }}>
                <svg viewBox="0 0 64 30"><rect y="4" width="40" height="18" rx="2" fill="var(--truck)" /><path d="M16 6h5l5 7-5 7h-5l5-7z" fill="#f5f80b" /><path d="M24 6h5l5 7-5 7h-5l5-7z" fill="var(--truck-2)" /><path d="M42 9h11l7 7v6H42z" fill="var(--truck)" /><path d="M45 11h7l4 5h-11z" fill="#f5f80b" /><circle className="pl-w" cx="9" cy="24" r="4.5" fill="#222" stroke="#888" /><circle className="pl-w" cx="19" cy="24" r="4.5" fill="#222" stroke="#888" /><circle className="pl-w" cx="52" cy="24" r="4.5" fill="#222" stroke="#888" /></svg>
              </motion.div>
              {fields.map((k, i) => <span key={k} className={`qf-stop ${i < filled ? 'on' : ''}`} style={{ left: `${((i + 1) / fields.length) * 100}%` }} />)}
            </div>
            <span className="qf-end b">{s.end}</span>
          </div>
        </div>

        <motion.div className="qf-card" initial={{ opacity: 0, y: 40, rotate: -1.5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.9, ease }}>
          <AnimatePresence mode="wait">
            {state === 'done' ? (
              <motion.div key="ok" className="qf-ok" role="status" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                <motion.svg viewBox="0 0 52 52" width="84" height="84"><circle cx="26" cy="26" r="24" fill="var(--y)" /><motion.path d="M15 27l7 7 15-16" fill="none" stroke="#0b0b0c" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.5 }} /></motion.svg>
                <h3>{s.ok}</h3><p>{s.okBody}</p>
                <button className="btn btn-ghost" onClick={() => { setV({ name: '', phone: '', from: '', to: '', size: '' }); setState('idle') }}>{s.again}</button>
              </motion.div>
            ) : (
              <motion.form key="f" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} className={state === 'error' ? 'shake' : ''}>
                <div className="qf-row">{field('name')}{field('phone', 'tel')}</div>
                <div className="qf-row">{field('from')}{field('to')}</div>
                <fieldset className="qf-sizes">
                  <legend>{s.size}</legend>
                  {s.sizes.map((z, zi) => (
                    <label key={z} className={v.size === z ? 'on' : ''}>
                      <input type="radio" name="qf-size" value={z} checked={v.size === z} onChange={set('size')} />
                      <svg viewBox="0 0 48 24" aria-hidden="true"><rect x="2" y="4" width={zi ? 44 : 24} height="16" rx="2" fill="currentColor" /></svg>
                      {z}
                    </label>
                  ))}
                </fieldset>
                <label className="hp" aria-hidden="true">
                  <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                </label>
                <AnimatePresence>
                  {(state === 'error' || state === 'fail') && (
                    <motion.p className="qf-err" role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                      {state === 'fail' ? s.sendErr : (v.phone && !phoneOk ? s.phoneErr : s.err)}
                    </motion.p>
                  )}
                </AnimatePresence>
                <button className="btn btn-y qf-send" disabled={state === 'sending'}>
                  {state === 'sending' ? s.sending : s.send}
                  <span className="qf-pct">{Math.round(progress * 100)}%</span>
                </button>
                <Link to="/contact" className="qf-full">{s.full}</Link>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- Subtle animated background ---------- */
export function BgFx() {
  return (
    <div className="bgfx" aria-hidden="true">
      <div className="bgfx-blob b1" /><div className="bgfx-blob b2" /><div className="bgfx-blob b3" />
    </div>
  )
}

/* ---------- 3D container showcase (20ft / 40ft) ---------- */
export function ContainerShowcase({ c, theme }) {
  const ref = useRef(null)
  const stage = useRef(null)
  const [i, setI] = useState(1)
  const near = useNearView(ref)
  useEffect(() => {
    if (!near) return
    let s, dead = false
    import('./scene/ContainerStage').then(({ ContainerStage }) => {
      if (dead || !ref.current) return
      s = stage.current = new ContainerStage(ref.current, { theme })
      s.show(i)
    })
    return () => { dead = true; s?.dispose() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, near])
  useEffect(() => { stage.current?.show(i) }, [i])
  const it = c.items[i]
  return (
    <section className="section cshow">
      <div className="container">
        <div className="sec-head">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>{c.eyebrow}</motion.p>
          <motion.h2 className="h2 wide" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>{c.title}</motion.h2>
        </div>
        <div className="cs-grid">
          <div className="stage cs-stage">
            <canvas ref={ref} aria-label={c.hint} />
            <span className="stage-hint">↔ {c.hint}</span>
            <div className="cs-toggle" role="tablist">
              {c.items.map((x, k) => (
                <button key={x.k} role="tab" aria-selected={i === k} className={i === k ? 'on' : ''} onClick={() => setI(k)}>
                  {i === k && <motion.span layoutId="cs-pill" className="cs-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span>{x.k}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="cs-info">
            <AnimatePresence mode="wait">
              <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }}>
                <p className="cs-size">{it.k}</p>
                <p className="lead">{it.d}</p>
                <dl className="cs-specs">
                  {c.specs.map((label, k) => (
                    <div key={label}><dt>{label}</dt><dd>{it.v[k]}</dd></div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
            <p className="cs-note">{c.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
