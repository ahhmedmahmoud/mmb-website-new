import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eyebrow, Arrow, Chevrons, ease } from '../ui'
import { submitLead } from '../lib/lead'

const STEP1 = ['service', 'size', 'from', 'to', 'volume']
const STEP2 = ['name', 'company', 'biz', 'phone', 'email']

export default function ContactPage({ data }) {
  const c = data.contact
  const f = c.fields
  const [step, setStep] = useState(0)
  const [v, setV] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')
  const [hp, setHp] = useState('')

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })
  const errOf = (k) => {
    const val = (v[k] || '').trim()
    if ([...STEP1, ...STEP2].includes(k) && !val) return c.err.req
    if (k === 'phone' && val && !/^01\d{9}$/.test(val.replace(/\s/g, ''))) return c.err.phone
    if (k === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return c.err.email
    return ''
  }
  const check = (keys) => {
    setTouched((t) => ({ ...t, ...Object.fromEntries(keys.map((k) => [k, true])) }))
    const bad = keys.find((k) => errOf(k))
    if (bad) document.getElementById(`f-${bad}`)?.focus()
    return !bad
  }
  const next = () => { if (check(STEP1)) setStep(1) }
  const submit = async (e) => {
    e.preventDefault()
    if (!check(STEP2)) return
    setStatus('sending')
    try {
      await submitLead({ type: 'quote', website: hp, ...v })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  const err = ({ k }) => (touched[k] && errOf(k) ? <span className="f-err" id={`e-${k}`} role="alert">{errOf(k)}</span> : null)
  const aria = (k) => ({ id: `f-${k}`, 'aria-invalid': !!(touched[k] && errOf(k)), 'aria-describedby': touched[k] && errOf(k) ? `e-${k}` : undefined, onBlur: () => setTouched({ ...touched, [k]: true }) })
  const choice = ({ k }) => (
    <fieldset className="f-field f-full">
      <legend>{f[k][0]} <i>*</i></legend>
      <div className="chips" id={`f-${k}`} tabIndex={-1}>
        {f[k][1].map((o) => (
          <label key={o} className={v[k] === o ? 'is-on' : ''}>
            <input type="radio" name={k} value={o} checked={v[k] === o} onChange={set(k)} />{o}
          </label>
        ))}
      </div>
      {err({ k })}
    </fieldset>
  )
  const text = ({ k, type = 'text', req = true, dir, full }) => (
    <div className={`f-field ${full ? 'f-full' : ''}`}>
      <label htmlFor={`f-${k}`}>{f[k][0]} {req && <i>*</i>}</label>
      <input type={type} dir={dir} placeholder={f[k][1] || ''} value={v[k] || ''} onChange={set(k)} {...aria(k)} />
      {err({ k })}
    </div>
  )

  return (
    <section className="contact-page">
      <div className="container contact-grid">
        <div className="contact-main">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <motion.h1 className="p-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>{c.title}</motion.h1>
          <p className="lead">{c.body}</p>

          <div className="form-card">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div key="ok" className="f-ok" role="status" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
                  <Chevrons />
                  <h2>{c.ok[0]}</h2>
                  <p>{c.ok[1].replace('{name}', v.name || '')}</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ol className="f-steps">
                    {c.step.map((s, i) => <li key={s} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}><span>{i + 1}</span>{s}</li>)}
                  </ol>
                  <AnimatePresence mode="wait" initial={false}>
                    {step === 0 ? (
                      <motion.div key="s1" className="f-grid" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35, ease }}>
                        {choice({ k: "service" })}
                        {choice({ k: "size" })}
                        {text({ k: "from" })}
                        {text({ k: "to" })}
                        {choice({ k: "volume" })}
                        {text({ k: "cargo", req: false })}
                        {text({ k: "date", type: "date", req: false })}
                        <div className="f-actions f-full">
                          <button type="button" className="btn btn-y" onClick={next}>{c.next}<Arrow /></button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div key="s2" className="f-grid" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35, ease }}>
                        {text({ k: "name" })}
                        {text({ k: "company" })}
                        {choice({ k: "biz" })}
                        {text({ k: "phone", type: "tel", dir: "ltr" })}
                        {text({ k: "email", type: "email", dir: "ltr" })}
                        <fieldset className="f-field f-full">
                          <legend>{f.via[0]}</legend>
                          <div className="chips">
                            {f.via[1].map((o) => (
                              <label key={o} className={v.via === o ? 'is-on' : ''}><input type="radio" name="via" value={o} checked={v.via === o} onChange={set('via')} />{o}</label>
                            ))}
                          </div>
                        </fieldset>
                        <div className="f-field f-full">
                          <label htmlFor="f-notes">{f.notes[0]}</label>
                          <textarea id="f-notes" rows="3" value={v.notes || ''} onChange={set('notes')} />
                        </div>
                        <label className="hp" aria-hidden="true">
                          <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                        </label>
                        {status === 'error' && <p className="f-err f-full" role="alert">{c.err.send}</p>}
                        <div className="f-actions f-full">
                          <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>{c.prev}</button>
                          <button className="btn btn-y" disabled={status === 'sending'}>{status === 'sending' ? c.sending : c.send}<Arrow /></button>
                        </div>
                        <p className="f-privacy f-full">{c.privacy}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <aside className="contact-side">
          <div className="side-box">
            <h2>{c.next3[0]}</h2>
            <ol className="next3">
              {c.next3[1].map(([k, d], i) => <li key={k}><span>{i + 1}</span><div><b>{k}</b><p>{d}</p></div></li>)}
            </ol>
            <p className="includes">{c.includes}</p>
          </div>
          <div className="side-box">
            <dl className="details">
              {c.details.map(([k, d]) => (
                <div key={k}><dt>{k}</dt><dd>{k.match(/تليفون|Phone/) ? <a href={`tel:${d}`} dir="ltr">{d}</a> : k.match(/إيميل|Email/) ? <a href={`mailto:${d}`}>{d}</a> : d}</dd></div>
              ))}
            </dl>
            <iframe className="map-embed" title="MMB — Maadi, Cairo" loading="lazy" src="https://www.google.com/maps?q=Maadi,+Cairo,+Egypt&output=embed" />
          </div>
          <div className="side-box other">
            {c.other.map(([k, d]) => <p key={k}><span>{k}</span><a href={d.includes('@') ? `mailto:${d}` : '/contact'}>{d}</a></p>)}
          </div>
        </aside>
      </div>
    </section>
  )
}
