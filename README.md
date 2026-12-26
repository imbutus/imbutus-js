# imbutus (npm)

Client for the imbutus API. The default base URL is `https://imbutus.com`; no extra config is needed.

```bash
npm install imbutus
npx imbutus login <your-api-key>   # saves ~/.config/imbutus/config.json (mode 600)
npx imbutus models
npx imbutus chat "hello" --model imbutus/deepseek-v4.1-flash-slow-1214-abliterated
```

```js
const { Imbutus } = require('imbutus')
const client = new Imbutus()            // IMBUTUS_API_KEY or saved key
const list = await client.models()      // GET /v1/models (needs the key)
const out = await client.chat('hello')  // POST /v1/chat/completions, model default imbutus/deepseek-v4.1-flash-slow-1214-abliterated
```

Environment: `IMBUTUS_API_KEY`, `IMBUTUS_API_BASE` (default `https://imbutus.com`).
