#!/usr/bin/env node
const { Imbutus, saveKey, CONFIG_PATH } = require('./index')

async function main() {
  const [cmd, ...args] = process.argv.slice(2)
  if (!cmd || cmd === '--help' || cmd === '-h') {
    console.log(`imbutus — client for imbutus.com (default base URL)

  imbutus login <api-key>           save the key to ${CONFIG_PATH} (mode 600)
  imbutus models                    list model ids
  imbutus chat "<text>" [--model M] chat with a model (IMBUTUS_API_KEY or saved key)`)
    return
  }
  if (cmd === 'login') {
    if (!args[0]) { console.error('usage: imbutus login <api-key>'); process.exit(1) }
    console.log('saved ' + saveKey(args[0]))
    return
  }
  const client = new Imbutus()
  if (cmd === 'models') {
    const d = await client.models()
    for (const m of d.data || []) console.log(m.id)
    return
  }
  if (cmd === 'chat') {
    let model = 'imbutus/deepseek-v4.1-flash-slow-1214-abliterated'
    const text = []
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '--model') { model = args[++i]; continue }
      text.push(args[i])
    }
    const d = await client.chat(text.join(' '), { model })
    console.log(d.choices?.[0]?.message?.content ?? JSON.stringify(d))
    return
  }
  console.error('unknown command: ' + cmd)
  process.exit(1)
}
main().catch((e) => { console.error(e.message); process.exit(1) })
