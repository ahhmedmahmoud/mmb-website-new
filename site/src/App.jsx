import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useTransform } from 'framer-motion'
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { Reveal, Chevrons, Eyebrow, Arrow, ease } from './ui'
import { Icon, ICONS } from './icons'
import { useTheme, ThemeToggle, Logo, Preloader, Curtain, TruckStageView, Count, QuickForm, BgFx, ContainerShowcase, useNearView } from './components'
const Blocks = lazy(() => import('./pages/Blocks'))
import pagesAr from './pages/ar'
import pagesEn from './pages/en'
import { LangContext, content } from './i18n'
import { applySeo } from './seo'

const SVC = ['/services/container-transportation', '/services/dedicated-fleet', '/services/gps-tracking', '/services/insured-transportation', '/services/sla-transport', '/services/cross-border', '/services/logistics-consulting']
const IND = ['/industries/freight-forwarders', '/industries/3pl', '/industries/importers', '/industries/manufacturers', '/industries/fmcg', '/industries/warehousing']
const INSIGHTS = ['/insights/port-to-factory', '/insights/20-vs-40', '/insights/7-questions']

function Header({ t, lang, setLang, theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`header ${solid || open ? 'is-solid' : ''}`}>
      <Link to="/" className="brand" aria-label="MMB for Logistics"><Logo theme={theme} /></Link>
      <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
        {t.nav.map((n, i) => (
          <NavLink key={n} to={t.navTo[i]} end={i === 0}>{n}</NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <ThemeToggle theme={theme} setTheme={setTheme} label={lang === 'ar' ? 'تبديل الوضع الليلي' : 'Toggle dark mode'} />
        <button className="lang" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} aria-label="Switch language">{t.langSwitch}</button>
        <Link to="/contact" className="btn btn-y btn-sm">{t.quote}</Link>
        <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span />
        </button>
      </div>
    </header>
  )
}

function Hero({ t, lang, theme }) {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const scene = useRef(null)
  const tag = useRef(null)
  const [scn, setScn] = useState(0)
  const [truck, setTruck] = useState(-1)
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] })

  useEffect(() => {
    let s, dead = false
    import('./scene/HeroScene').then(({ HeroScene }) => {
      if (dead || !canvas.current) return
      s = scene.current = new HeroScene(canvas.current, {
        onTruck: setTruck,
        onTag: (x, y) => { if (tag.current) tag.current.style.transform = `translate(${x}px, ${y}px)` },
        rtl: lang === 'ar', theme })
      s.setProgress(scrollYProgress.get())
    })
    return () => { dead = true; s?.dispose(); scene.current = null }
  }, [lang, theme, scrollYProgress])
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scene.current?.setProgress(v)
    setScn(Math.min(3, Math.floor(v * 4)))
  })
  const goScene = (i) => {
    const el = wrap.current
    const top = el.offsetTop + (el.offsetHeight - window.innerHeight) * (i * 0.25 + 0.2)
    window.__lenis ? window.__lenis.scrollTo(top) : window.scrollTo({ top, behavior: 'smooth' })
  }
  const closeTruck = () => { setTruck(-1); scene.current?.select(-1) }
  const c = t.truckCard
  const route = truck >= 0 ? c.routes[truck % c.routes.length] : null
  const num = (n) => (lang === 'ar' ? n.toLocaleString('ar-EG', { useGrouping: false }) : n)

  return (
    <section id="top" ref={wrap} className="hero">
      <div className="hero-sticky">
        <canvas ref={canvas} className="hero-canvas" aria-label={t.hero.hint} />
        <div className="hero-shade" />
        <motion.div className="hero-copy container">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <Chevrons />{t.hero.eyebrow}
          </motion.p>
          <h1 className="hero-title">
            {t.hero.title.map((l, i) => (
              <span className="line" key={lang + i}>
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.25 + i * 0.12 }}>
                  {i === 1 ? <em>{l}</em> : l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8, ease }}>
            {t.hero.sub}
          </motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8, ease }}>
            <Link to="/contact" className="btn btn-y">{t.quote}<Arrow /></Link>
            <a href="#process" className="btn btn-ghost">{t.hero.cta2}</a>
          </motion.div>
        </motion.div>

        <div className="journey-tag" ref={tag} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={scn + lang} className="jt-card" initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.95 }} transition={{ duration: 0.35, ease }}>
              <Icon name={['mmb', 'gps', 'sla', 'check'][scn]} size={30} />
              <span><b>{t.hero.usp[scn][0]}</b><small>{t.hero.usp[scn][1]}</small></span>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.p className="hero-hint" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
          <Icon name="container" size={22} />{t.hero.hint}
        </motion.p>

        <div className="gps-rail" aria-hidden="true">
          {t.scenes.map((s, i) => (
            <button key={s.k} className={'gps-rail-dot' + (scn === i ? ' is-on' : scn > i ? ' is-done' : '')} data-label={s.k} onClick={() => goScene(i)} aria-label={s.k} />
          ))}
        </div>

        <motion.div className="hero-scroll-indicator" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}>
          <span>{lang === 'ar' ? 'انزل' : 'Scroll'}</span>
        </motion.div>

        <AnimatePresence>
          {route && (
            <motion.aside
              className="truck-card" role="dialog" aria-label={c.trip}
              initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease }}
            >
              <div className="tc-head">
                <span className="tc-live"><span className="pulse" />{c.transit}</span>
                <button onClick={closeTruck} aria-label={c.close}>×</button>
              </div>
              <div className="tc-top">
                <Icon name="container" size={44} />
                <p className="tc-id">MMB-{num(2041 + truck * 17)}</p>
              </div>
              <div className="tc-route">
                <span>{route[0]}</span>
                <span className="tc-line"><i /></span>
                <span>{route[1]}</span>
              </div>
              <dl>
                <div><dt>{c.box}</dt><dd>{truck % 2 ? num(20) : num(40)} {lang === 'ar' ? 'قدم' : 'ft'}</dd></div>
                <div><dt>{c.eta}</dt><dd>{num(13 + truck)}:{num(30)}</dd></div>
              </dl>
              <div className="tc-tags"><span>✓ {c.insured}</span><span>✓ {c.gps}</span></div>
              <p className="tc-sample">{c.sample}</p>
            </motion.aside>
          )}
        </AnimatePresence>

        <div className="scene-tabs" role="tablist">
          {t.scenes.map((s, i) => (
            <button key={s.k} role="tab" aria-selected={scn === i} className={scn === i ? 'is-on' : ''} onClick={() => goScene(i)}>
              <Icon name={ICONS.scenes[i]} size={30} />
              <span className="st-txt">
                <span className="st-k">{s.k}</span>
                <span className="st-d">{s.d}</span>
              </span>
              <span className="st-bar"><motion.span animate={{ scaleX: scn === i ? 1 : 0 }} transition={{ duration: 0.6, ease }} /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/** A road band with MMB trucks driving across it — used as a section divider. */
export function TruckLane({ reverse = false }) {
  return (
    <div className={`lane ${reverse ? 'is-rev' : ''}`} aria-hidden="true">
      <div className="lane-road" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="lane-truck" style={{ animationDelay: `${i * -6}s` }}>
          <svg viewBox="0 0 160 60">
            <rect x="0" y="6" width="104" height="40" rx="5" fill="var(--truck)" />
            <path d="M52 10h12l13 16-13 16H52l13-16z" fill="#f5f80b" /><path d="M70 10h12l13 16-13 16H70l13-16z" fill="var(--truck-2)" />
            <text x="12" y="34" fill="var(--truck-2)" fontFamily="TT Hoves Pro, sans-serif" fontWeight="900" fontSize="18">MMB</text>
            <path d="M108 16h28l18 18v14h-46z" fill="var(--truck)" /><path d="M114 20h20l12 12h-32z" fill="#f5f80b" />
            {[22, 44, 134].map((x) => <circle key={x} className="lw" cx={x} cy="50" r="9" fill="#222" stroke="#999" strokeWidth="3" strokeDasharray="5 4" />)}
          </svg>
        </div>
      ))}
    </div>
  )
}

function Stats({ t }) {
  return (
    <section className="stats" aria-label="Key facts">
      <div className="container stats-grid">
        {t.stats.map(([n, l], i) => (
          <Reveal key={l} i={i} className="stat">
            <span className="stat-ico"><Icon name={ICONS.stats[i]} size={40} /></span>
            <span className="stat-n"><Count value={n} /></span>
            <span className="stat-l">{l}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Moving({ t }) {
  const m = t.moving
  return (
    <section className="moving" aria-label={m.title}>
      <div className="mv-track">
        {[0, 1].map((k) => (
          <div key={k} className="mv-row" aria-hidden={k === 1}>
            {[0, 1, 2].map((j) => (
              <span key={j}>{m.title}<Chevrons /><b>{m.tag}</b><Chevrons /></span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

function TwoWay({ t }) {
  const s = t.twoWay
  return (
    <section className="section tight twoway">
      <div className="container">
        <div className="sec-head">
          <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2 wide" i={1}>{s.title}</Reveal>
        </div>
        <div className="tw-grid">
          {s.items.map(([k, flow, d], i) => (
            <Reveal key={k} i={i} className={`tw-card ${i ? 'is-out' : ''}`}>
              <div className="tw-top">
                <Icon name={i ? 'shipOut' : 'shipIn'} size={56} />
                <span className="tw-flow">{flow}</span>
              </div>
              <div className="tw-road" aria-hidden="true"><span className="tw-dot" /><span className="tw-dot b" /><i><Icon name="container" size={36} /></i></div>
              <h3>{k}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FleetControlRoom({ t }) {
  const s = t.fleetRoom
  return (
    <section className="section fleet-room">
      <div className="container">
        <div className="sec-head">
          <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2" i={1}>{s.title}</Reveal>
          <Reveal as="p" className="lead" i={2}>{s.body}</Reveal>
        </div>
        <div className="fr-grid">
          {[s.fleet, s.room].map((col, ci) => (
            <Reveal as="div" i={ci} key={col.heading} className="fr-col">
              <div className="fr-stat">
                <span className="fr-stat-n mono">{col.stat[0]}</span>
                <div>
                  <b>{col.stat[1]}</b>
                  <small>{col.stat[2]}</small>
                </div>
              </div>
              <h3 className="fr-h">{col.heading}</h3>
              <p className="fr-intro">{col.intro}</p>
              <ul className="fr-list">
                {col.items.map(([k, d, ic]) => (
                  <li key={k} className="fr-item">
                    <span className="fr-ico"><Icon name={ic} size={28} /></span>
                    <div>
                      <strong>{k}</strong>
                      <span>{d}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal i={2} className="fr-cta">
          <Link to="/fleet" className="btn btn-y">{s.cta}<Arrow /></Link>
        </Reveal>
      </div>
    </section>
  )
}

function Problem({ t }) {
  const p = t.problem
  return (
    <section className="section problem">
      <div className="container">
        <div className="sec-head">
          <Reveal><Eyebrow>{p.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2 wide" i={1}>{p.title}</Reveal>
          <Reveal as="p" className="lead" i={2}>{p.body}</Reveal>
        </div>
        <div className="compare">
          {p.cards.map(([k, d], i) => (
            <Reveal key={k} i={i} className={`compare-card ${i === 2 ? 'is-us' : ''}`}>
              <div className="cc-ico"><Icon name={ICONS.compare[i]} size={64} /></div>
              <span className={`cc-tag ${i === 2 ? 'ok' : 'no'}`}>{i === 2 ? '✓' : '✕'}</span>
              <h3>{k}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function About({ t }) {
  const a = t.about
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <div>
          <Reveal><Eyebrow>{a.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2" i={1}>{a.title}</Reveal>
        </div>
        <div>
          <Reveal as="p" className="lead" i={2}>{a.body}</Reveal>
          <Reveal i={3}><Link className="link" to="/about">{a.link}<Arrow /></Link></Reveal>
        </div>
      </div>
      <TruckLane />
    </section>
  )
}

function Services({ t, theme }) {
  const s = t.services
  const [open, setOpen] = useState(0)
  const isAr = t.langSwitch === 'EN'
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="sec-head">
          <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2 wide" i={1}>{s.title}</Reveal>
        </div>
        <div className="svc-grid">
          <Reveal className="svc-stage" i={1}>
            <TruckStageView theme={theme} variant={open} hint={isAr ? 'اسحب لتدوير الشاحنة' : 'Drag to spin'} />
            <AnimatePresence mode="wait">
              <motion.div key={open} className="svc-badge" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <Icon name={ICONS.services[open]} size={36} /><span>{s.items[open][0]}</span>
              </motion.div>
            </AnimatePresence>
          </Reveal>
          <ul className="svc-list">
            {s.items.map(([k, d], i) => (
              <Reveal as="li" key={k} i={i} className={`svc ${open === i ? 'is-open' : ''}`} onMouseEnter={() => setOpen(i)}>
                <button className="svc-row" onClick={() => setOpen(i)} aria-expanded={open === i}>
                  <span className="svc-ico"><Icon name={ICONS.services[i]} size={34} /></span>
                  <span className="svc-k">{k}</span>
                  <span className="svc-plus" aria-hidden="true" />
                </button>
                <motion.div className="svc-body" initial={false} animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.45, ease }}>
                  <p>{d}</p>
                  <Link to={SVC[i]} className="link svc-more">{isAr ? 'تفاصيل الخدمة' : 'Service details'}<Arrow /></Link>
                </motion.div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Why({ t }) {
  const w = t.why
  return (
    <section className="section why">
      <div className="container">
        <div className="sec-head">
          <Reveal><Eyebrow>{w.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2 wide" i={1}>{w.title}</Reveal>
        </div>
        <div className="why-grid">
          {w.items.map(([k, d], i) => (
            <Reveal key={k} i={i} className={`why-card ${i === 0 ? 'is-big' : ''}`}>
              <div className="why-ico"><Icon name={ICONS.why[i]} size={i === 0 ? 96 : 52} /></div>
              <h3>{k}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Industries({ t }) {
  const s = t.industries
  return (
    <section id="industries" className="section industries">
      <div className="container">
        <div className="sec-head">
          <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2 wide" i={1}>{s.title}</Reveal>
        </div>
        <div className="ind-grid">
          {s.items.map((k, i) => (
            <Reveal key={k} i={i}>
              <Link to={IND[i]} className="ind">
                <Icon name={ICONS.industries[i]} size={52} />
                <span>{k}</span>
                <span className="ind-go"><Arrow /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process({ t }) {
  const s = t.process
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] })
  const pos = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section id="process" className="section process" ref={ref}>
      <div className="container">
        <div className="sec-head">
          <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2 wide" i={1}>{s.title}</Reveal>
        </div>
        <div className="steps">
          <div className="steps-rail">
            <motion.span className="rail-fill" style={{ scaleX: scrollYProgress }} />
            <motion.span className="rail-truck" style={{ insetInlineStart: pos }}><Icon name="container" size={44} /></motion.span>
          </div>
          {s.steps.map(([k, d], i) => (
            <Reveal key={k} i={i} className="step">
              <span className="step-ico"><Icon name={ICONS.steps[i]} size={40} /><b>{i + 1}</b></span>
              <h3>{k}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Coverage({ t, theme }) {
  const s = t.coverage
  const canvas = useRef(null)
  const scene = useRef(null)
  const labels = useRef([])
  const [on, setOn] = useState(-1)
  const near = useNearView(canvas)
  useEffect(() => {
    if (!near) return
    let m, dead = false
    import('./scene/MapScene').then(({ MapScene }) => {
      if (dead || !canvas.current) return
      m = scene.current = new MapScene(canvas.current, {
        theme,
        onFrame: (pts) => pts.forEach(([x, y, vis], i) => {
          const el = labels.current[i]
          if (el) { el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`; el.style.opacity = vis ? '' : 0 }
        }),
      })
      m.onPick = (i) => setOn((cur) => (cur === i ? -1 : i))
    })
    return () => { dead = true; m?.dispose() }
  }, [theme, near])
  useEffect(() => { scene.current?.focus(on) }, [on])
  return (
    <section className="section coverage">
      <div className="container cov-grid">
        <div>
          <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
          <Reveal as="h2" className="h2" i={1}>{s.title}</Reveal>
          <Reveal as="p" className="lead" i={2}>{s.body}</Reveal>
          <Reveal i={3} className="cov-tags">
            {s.places.map((p, i) => (
              <button key={p} className={on === i ? 'on' : ''} aria-pressed={on === i} onClick={() => setOn(on === i ? -1 : i)}><Icon name="pin" size={18} />{p}</button>
            ))}
          </Reveal>
          <Reveal i={4} as="p" className="cov-legend"><span className="lg-port" />{s.legend[0]}<span className="lg-zone" />{s.legend[1]}<span className="lg-border" />{s.legend[2]}</Reveal>
        </div>
        <Reveal className="map map3d" i={2}>
          <canvas ref={canvas} aria-label={s.hint} />
          {s.places.map((p, i) => (
            <button key={p} ref={(el) => (labels.current[i] = el)} className={'map-lbl' + (on === i ? ' on' : '')} onClick={() => setOn(on === i ? -1 : i)}>{p}</button>
          ))}
          <AnimatePresence>
            {on >= 0 ? (
              <motion.button key="back" className="map-back" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} onClick={() => setOn(-1)}>← {s.back}</motion.button>
            ) : (
              <motion.span key="hint" className="stage-hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{s.hint}</motion.span>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}

function Insights({ t }) {
  const s = t.insights
  const covers = ['pickup', 'container', 'sla']
  return (
    <section id="insights" className="section insights">
      <div className="container">
        <div className="sec-head row">
          <div>
            <Reveal><Eyebrow>{s.eyebrow}</Eyebrow></Reveal>
            <Reveal as="h2" className="h2 wide" i={1}>{s.title}</Reveal>
          </div>
          <Reveal i={2}><Link to="/insights" className="btn btn-ghost">{t.nav[5]}<Arrow /></Link></Reveal>
        </div>
        <div className="posts">
          {s.items.map(([c, k], i) => (
            <Reveal key={k} i={i}>
              <Link to={INSIGHTS[i]} className="post">
                <div className={`post-img c${i}`}><Icon name={covers[i]} size={120} /></div>
                <span className="post-cat">{c}</span>
                <h3>{k}</h3>
                <span className="link">{s.read}<Arrow /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA({ t }) {
  const s = t.cta
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <Reveal as="h2" className="h2 cta-title">{s.title}</Reveal>
          <Reveal as="p" className="lead" i={1}>{s.body}</Reveal>
          <Reveal i={2} className="cta-actions">
            <Link to="/contact" className="btn btn-dark">{t.quote}<Arrow /></Link>
            <span>{s.or} <a href="tel:0223104136" dir="ltr">0223104136</a></span>
          </Reveal>
        </div>
      </div>
      <TruckLane reverse />
    </section>
  )
}

function Footer({ t, theme }) {
  const f = t.footer
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <Logo theme={theme} className="foot-logo" />
          <p className="foot-slogan">{f.slogan}</p>
          {f.tagline && <p className="foot-tagline">{f.tagline}</p>}
        </div>
        <div>
          <h4>{f.links}</h4>
          {t.nav.map((n, i) => <Link key={n} to={t.navTo[i]}>{n}</Link>)}
        </div>
        <div>
          <h4>{f.contact}</h4>
          <p>{f.address}</p>
          <a href="tel:0223104136" dir="ltr">0223104136</a>
          <a href="mailto:info@mmbass.com">info@mmbass.com</a>
        </div>
      </div>
      <div className="container foot-bottom">
        <span>{f.rights}</span>
      </div>
    </footer>
  )
}

function HomeChallenge({ t }) {
  const h = t.homeChallenge
  if (!h) return null
  return (
    <section className="challenge">
      <div className="container challenge-grid">
        <Reveal className="ch-col ch-market">
          <p className="ch-tag">{h.marketTag}</p>
          <h3 className="ch-title">{h.marketTitle}</h3>
          <p className="ch-body">{h.marketBody}</p>
        </Reveal>
        <Reveal i={1} className="ch-col ch-mmb">
          <p className="ch-tag ch-tag-mmb">{h.mmbTag}</p>
          <h3 className="ch-title ch-title-mmb">{h.mmbTitle}</h3>
          <p className="ch-body">{h.mmbBody}</p>
        </Reveal>
      </div>
    </section>
  )
}

function HomeUsps({ t }) {
  const u = t.homeUsps
  if (!u) return null
  return (
    <section className="usps">
      <div className="container">
        <Reveal><p className="eyebrow"><Chevrons />{u.eyebrow}</p></Reveal>
        <Reveal i={1}><h2 className="h2 usps-title">{u.title}</h2></Reveal>
        <div className="usp-strip">
          {u.items.map(([label, desc, ico], i) => (
            <Reveal key={i} i={i + 2} className="usp-cell">
              <span className="usp-icon" aria-hidden="true"><Icon name={ico} /></span>
              <h3 className="usp-label">{label}</h3>
              <p className="usp-desc">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Home({ t, lang, theme }) {
  return (
    <>
      <Hero t={t} lang={lang} theme={theme} />
      <About t={t} />
      <HomeChallenge t={t} />
      <HomeUsps t={t} />
      <Services t={t} theme={theme} />
      <Why t={t} />
      <ContainerShowcase c={t.containers} theme={theme} />
      <FleetControlRoom t={t} />
      <TwoWay t={t} />
      <Industries t={t} />
      <Coverage t={t} theme={theme} />
      <Process t={t} />
      <Problem t={t} />
      <Stats t={t} />
      <Moving t={t} />
      <Insights t={t} />
      <CTA t={t} />
    </>
  )
}

function InnerPage({ data, path }) {
  const page = data[path]
  if (!page) {
    return (
      <section className="p-hero">
        <div className="container p-hero-inner">
          <div>
            <Eyebrow>404</Eyebrow>
            <h1 className="p-title">{data.ui.notFound}</h1>
            <Link to="/" className="btn btn-y p-hero-btn">{data.ui.home}<Arrow /></Link>
          </div>
        </div>
      </section>
    )
  }
  return <Suspense fallback={<div style={{ minHeight: '100vh' }} />}><Blocks page={page} data={data} /></Suspense>
}

function Shell({ lang, setLang, theme, setTheme }) {
  const t = content[lang]
  const data = lang === 'ar' ? pagesAr : pagesEn
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView()
    else window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0)
    applySeo(pathname.replace(/\/$/, '') || '/', lang)
  }, [pathname, hash, lang])

  return (
    <>
      <BgFx />
      <Header t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <Curtain id={pathname} rtl={lang === 'ar'} />
      <main key={lang + pathname + theme}>
        {pathname === '/' ? <Home t={t} lang={lang} theme={theme} /> : <InnerPage data={data} path={pathname.replace(/\/$/, '')} />}
      </main>
      {pathname !== '/contact' && <QuickForm key={lang} lang={lang} Link={Link} />}
      <Footer t={t} theme={theme} />
      <a className="wa-float" href="https://wa.me/20100505063" target="_blank" rel="noreferrer" aria-label={data.contact.whatsapp}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8a11 11 0 0 1-4.4-3.9c-.6-.9-1-1.9-1-2.9 0-1 .5-1.6.8-1.9.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.8.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z" /></svg>
      </a>
    </>
  )
}

export default function App() {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem('mmb-lang') || 'ar' } catch { return 'ar' }
  })
  const setLang = (l) => { setLangState(l); try { localStorage.setItem('mmb-lang', l) } catch { /* ignore */ } }
  const [theme, setTheme] = useTheme()
  // show the intro once per browser session
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('mmb-seen'))
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1 })
    window.__lenis = lenis
    let id
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', loading)
    if (!loading) sessionStorage.setItem('mmb-seen', '1')
    if (loading) window.__lenis?.stop(); else window.__lenis?.start()
  }, [loading])

  const ctx = useMemo(() => ({ lang, t: content[lang], theme }), [lang, theme])
  return (
    <LangContext.Provider value={ctx}>
      <AnimatePresence>{loading && <Preloader theme={theme} onDone={done} />}</AnimatePresence>
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<Shell lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />} />
        </Routes>
      </BrowserRouter>
    </LangContext.Provider>
  )
}
