const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE = /^01\d{9}$/

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

function latinDigits(s) {
  return String(s || '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s/g, '')
}

function clean(v) {
  return String(v || '').trim().slice(0, 2000)
}

export function validateLead(body) {
  const type = body?.type === 'newsletter' ? 'newsletter' : body?.type === 'quick' ? 'quick' : 'quote'
  if (body?.website) return { ok: true, spam: true, type }

  if (type === 'newsletter') {
    const email = clean(body.email).toLowerCase()
    if (!EMAIL.test(email)) return { ok: false, error: 'invalid', type }
    return { ok: true, type, data: { type, email } }
  }

  const name = clean(body.name)
  const phone = latinDigits(body.phone)
  const email = clean(body.email).toLowerCase()
  const from = clean(body.from)
  const to = clean(body.to)
  if (!name || !from || !to) return { ok: false, error: 'invalid', type }
  if (!PHONE.test(phone)) return { ok: false, error: 'invalid', type }
  if (type === 'quote' && !EMAIL.test(email)) return { ok: false, error: 'invalid', type }
  if (type === 'quick' && email && !EMAIL.test(email)) return { ok: false, error: 'invalid', type }

  return {
    ok: true,
    type,
    data: {
      type,
      name,
      phone,
      email,
      from,
      to,
      size: clean(body.size),
      service: clean(body.service),
      volume: clean(body.volume),
      cargo: clean(body.cargo),
      date: clean(body.date),
      company: clean(body.company),
      biz: clean(body.biz),
      via: clean(body.via),
      notes: clean(body.notes),
    },
  }
}

function format(data) {
  if (data.type === 'newsletter') return `Newsletter signup\nEmail: ${data.email}`
  const lines = [
    `Type: ${data.type}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    data.email && `Email: ${data.email}`,
    data.company && `Company: ${data.company}`,
    data.biz && `Business: ${data.biz}`,
    `From: ${data.from}`,
    `To: ${data.to}`,
    data.size && `Size: ${data.size}`,
    data.service && `Service: ${data.service}`,
    data.volume && `Volume: ${data.volume}`,
    data.cargo && `Cargo: ${data.cargo}`,
    data.date && `Date: ${data.date}`,
    data.via && `Preferred contact: ${data.via}`,
    data.notes && `Notes: ${data.notes}`,
  ]
  return lines.filter(Boolean).join('\n')
}

async function deliver(data, env) {
  const to = env.CONTACT_EMAIL || 'info@mmbass.com'
  const subject = data.type === 'newsletter'
    ? `MMB newsletter: ${data.email}`
    : `MMB ${data.type}: ${data.name} · ${data.from} → ${data.to}`
  const text = format(data)
  const payload = { ...data, _subject: subject, message: text }

  if (env.FORMSPREE_ID) {
    const r = await fetch(`https://formspree.io/f/${env.FORMSPREE_ID}`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!r.ok) throw new Error(`formspree ${r.status}`)
    return
  }

  if (env.RESEND_API_KEY) {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM || 'MMB Website <noreply@mmbass.com>',
        to: [to],
        reply_to: data.email || undefined,
        subject,
        text,
      }),
    })
    if (!r.ok) throw new Error(`resend ${r.status}`)
    return
  }

  const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.name || data.email,
      email: data.email || to,
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      message: text,
    }),
  })
  if (!r.ok) throw new Error(`formsubmit ${r.status}`)
}

export async function handleLead(request, env) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204 })
  if (request.method !== 'POST') return json({ error: 'method' }, 405)

  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'invalid' }, 400)
  }

  const parsed = validateLead(body)
  if (!parsed.ok) return json({ error: parsed.error }, 400)
  if (parsed.spam) return json({ ok: true })

  try {
    await deliver(parsed.data, env)
    return json({ ok: true })
  } catch (err) {
    console.error('lead deliver failed', err)
    return json({ error: 'send_failed' }, 502)
  }
}
