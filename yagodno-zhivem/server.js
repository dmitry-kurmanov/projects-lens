import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const port = Number(process.env.PORT) || 5180

const files = {
  '/': ['lens.html', 'text/html; charset=utf-8'],
  '/sw.js': ['sw.js', 'text/javascript; charset=utf-8'],
  '/manifest.webmanifest': ['manifest.webmanifest', 'application/manifest+json; charset=utf-8'],
  '/icons/icon-192.png': ['icons/icon-192.png', 'image/png'],
  '/icons/icon-512.png': ['icons/icon-512.png', 'image/png'],
  '/icons/icon-maskable-512.png': ['icons/icon-maskable-512.png', 'image/png'],
  '/icons/apple-touch-icon.png': ['icons/apple-touch-icon.png', 'image/png'],
}

http
  .createServer(async (req, res) => {
    const file = req.method === 'GET' && files[new URL(req.url, 'http://localhost').pathname]
    if (!file) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      return res.end('Not found')
    }
    res.writeHead(200, { 'Content-Type': file[1], 'Referrer-Policy': 'no-referrer-when-downgrade' })
    res.end(await fs.readFile(path.join(here, file[0])))
  })
  .listen(port, '127.0.0.1', () => console.log(`Projects Lens: http://localhost:${port}`))
