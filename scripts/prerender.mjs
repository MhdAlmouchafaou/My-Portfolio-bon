/**
 * Static pre-rendering (snapshot SSG) for the Vite SPA.
 *
 * After `vite build`, this script:
 *   1. serves the built `dist/` folder locally,
 *   2. drives headless Chrome to render each route (so React produces the DOM),
 *   3. saves the fully-rendered HTML to `dist/<route>/index.html`.
 *
 * Result: every page ships real HTML with all the content, so AI assistants
 * and crawlers that DON'T run JavaScript can read it. The live site still
 * hydrates and behaves as a normal SPA.
 *
 * No extra deps: uses Node's http server + the Chrome already on the machine,
 * driven over the DevTools protocol.
 */
import { createServer } from 'node:http'
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, extname } from 'node:path'
import { spawn } from 'node:child_process'

const DIST = join(process.cwd(), 'dist')
const PORT = 5599

// Routes to pre-render (keep in sync with the app's router + projects).
const ROUTES = [
  '/',
  '/projets',
  '/projet/sbc-collect',
  '/projet/myconcours',
  '/projet/musan',
  '/projet/cd-connect',
]

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean)

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/* ------------------------------ static server ----------------------------- */

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = decodeURIComponent((req.url || '/').split('?')[0])
      let filePath = join(DIST, url)
      // Directory or extensionless route → SPA entry (index.html).
      if (!extname(filePath) || (existsSync(filePath) && (await stat(filePath)).isDirectory())) {
        filePath = join(DIST, 'index.html')
      }
      if (!existsSync(filePath)) filePath = join(DIST, 'index.html')
      const data = await readFile(filePath)
      res.writeHead(200, {
        'Content-Type': MIME[extname(filePath)] || 'application/octet-stream',
      })
      res.end(data)
    } catch {
      res.writeHead(500)
      res.end('error')
    }
  })
  return new Promise((resolve) => server.listen(PORT, () => resolve(server)))
}

/* ------------------------------- chrome (CDP) ----------------------------- */

function findChrome() {
  for (const p of CHROME_CANDIDATES) if (p && existsSync(p)) return p
  return null
}

async function main() {
  const chromePath = findChrome()
  // No Chrome (e.g. a CI without a browser)? Skip gracefully — the SPA still
  // works via the host's rewrite fallback; only the SSG snapshots are skipped.
  if (!chromePath) {
    console.log(
      'Prerender: Chrome introuvable — étape SSG ignorée (le SPA reste fonctionnel).',
    )
    process.exit(0)
  }
  const server = await startServer()
  const dbgPort = 9444

  const chrome = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--remote-debugging-port=${dbgPort}`,
    '--window-size=1280,900',
    'about:blank',
  ])

  // Wait for the debugging endpoint.
  const { default: http } = await import('node:http')
  const httpGet = (path) =>
    new Promise((resolve, reject) => {
      const r = http.request(
        { host: 'localhost', port: dbgPort, path, method: 'GET' },
        (x) => {
          let d = ''
          x.on('data', (c) => (d += c))
          x.on('end', () => resolve(JSON.parse(d)))
        },
      )
      r.on('error', reject)
      r.end()
    })
  const httpPut = (path) =>
    new Promise((resolve, reject) => {
      const r = http.request(
        { host: 'localhost', port: dbgPort, path, method: 'PUT' },
        (x) => {
          let d = ''
          x.on('data', (c) => (d += c))
          x.on('end', () => resolve(JSON.parse(d)))
        },
      )
      r.on('error', reject)
      r.end()
    })

  for (let i = 0; i < 40; i++) {
    try {
      await httpGet('/json/version')
      break
    } catch {
      await sleep(250)
    }
  }

  let done = 0
  for (const route of ROUTES) {
    const targetUrl = `http://localhost:${PORT}${route}`
    const tab = await httpPut('/json/new?' + encodeURIComponent(targetUrl))
    // Use the global WebSocket (Node 22+).
    const sock = new WebSocket(tab.webSocketDebuggerUrl)
    let id = 0
    const pending = new Map()
    const send = (method, params = {}) =>
      new Promise((resolve) => {
        const mid = ++id
        pending.set(mid, resolve)
        sock.send(JSON.stringify({ id: mid, method, params }))
      })
    await new Promise((r) => (sock.onopen = r))
    sock.onmessage = (m) => {
      const msg = JSON.parse(m.data)
      if (msg.id && pending.has(msg.id)) {
        pending.get(msg.id)(msg.result)
        pending.delete(msg.id)
      }
    }

    await send('Page.enable')
    await send('Runtime.enable')
    await send('Page.navigate', { url: targetUrl })
    // Give React time to render content + data.
    await sleep(route === '/' ? 4500 : 4000)

    const { result } = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: '"<!doctype html>\\n" + document.documentElement.outerHTML',
    })

    const html = result.value
    const outDir = route === '/' ? DIST : join(DIST, route)
    await mkdir(outDir, { recursive: true })
    await writeFile(join(outDir, 'index.html'), html, 'utf8')

    done++
    console.log(`  ✓ prerendered ${route}  (${html.length} chars)`)
    sock.close()
  }

  chrome.kill()
  server.close()
  console.log(`\nSSG: ${done}/${ROUTES.length} pages pré-rendues dans dist/.`)
  process.exit(0)
}

main().catch((e) => {
  console.error('Prerender failed:', e)
  process.exit(1)
})
