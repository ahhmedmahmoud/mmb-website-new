import { handleLead } from './lead.js'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/lead') return handleLead(request, env)
    return env.ASSETS.fetch(request)
  },
}
