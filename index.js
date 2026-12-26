// imbutus — client for the imbutus API. Default base URL: https://imbutus.com
// Auth: IMBUTUS_API_KEY env var, or apiKey option, or ~/.config/imbutus/config.json.
const fs = require('fs')
const os = require('os')
const path = require('path')

const CONFIG_PATH = path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config'), 'imbutus', 'config.json')

function configKey() {
  try { return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8')).api_key || '' } catch { return '' }
}
function saveKey(apiKey) {
  fs.mkdirSync(path.dirname(CONFIG_PATH), { recursive: true })
  fs.writeFileSync(CONFIG_PATH, JSON.stringify({ api_key: apiKey }, null, 2) + '\n', { mode: 0o600 })
  return CONFIG_PATH
}

class Imbutus {
  constructor({ apiKey = process.env.IMBUTUS_API_KEY || configKey(), baseUrl = process.env.IMBUTUS_API_BASE || 'https://imbutus.com' } = {}) {
    this.apiKey = apiKey
    this.baseUrl = baseUrl.replace(/\/+$/, '')
  }

  async request(method, p, body, { auth = true } = {}) {
    const headers = { 'content-type': 'application/json' }
    if (auth && this.apiKey) headers.authorization = `Bearer ${this.apiKey}`
    const res = await fetch(this.baseUrl + p, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) })
    const text = await res.text()
    let data
    try { data = JSON.parse(text) } catch { data = text }
    if (!res.ok) throw new Error(`imbutus HTTP ${res.status}: ${typeof data === 'string' ? data.slice(0, 300) : JSON.stringify(data).slice(0, 300)}`)
    return data
  }

  models() { return this.request('GET', '/v1/models') }

  chat(messages, { model = 'imbutus/deepseek-v4.1-flash-slow-1214-abliterated', max_tokens, temperature, ...rest } = {}) {
    if (!this.apiKey) throw new Error('no API key: set IMBUTUS_API_KEY or run `imbutus login <key>`')
    const list = typeof messages === 'string' ? [{ role: 'user', content: messages }] : messages
    return this.request('POST', '/v1/chat/completions', { model, messages: list, max_tokens, temperature, ...rest })
  }
}

module.exports = { Imbutus, saveKey, CONFIG_PATH }
