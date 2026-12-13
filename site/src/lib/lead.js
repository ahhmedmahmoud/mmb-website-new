export async function submitLead(payload) {
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  let data = {}
  try { data = await res.json() } catch { /* ignore */ }
  if (!res.ok || !data.ok) {
    const err = new Error(data.error || 'send_failed')
    err.status = res.status
    throw err
  }
  return data
}
