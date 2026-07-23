import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.resolve(__dirname, 'src/data')

function readJson(file) {
  const filePath = path.join(DATA_DIR, file)
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, '[]', 'utf-8')
      return []
    }
    const raw = fs.readFileSync(filePath, 'utf-8').trim()
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeJson(file, data) {
  const filePath = path.join(DATA_DIR, file)
  fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

function sendJson(res, status, data) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(data))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => { body += chunk })
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : null)
      } catch (e) {
        reject(e)
      }
    })
    req.on('error', reject)
  })
}

export function jsonApiPlugin() {
  return {
    name: 'json-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next()

        const url = req.url.split('?')[0]

        try {
          if (url === '/api/users') {
            if (req.method === 'GET') {
              return sendJson(res, 200, readJson('users.json'))
            }
            if (req.method === 'POST') {
              const data = await readBody(req)
              writeJson('users.json', data)
              return sendJson(res, 200, { success: true, message: 'Users saved!' })
            }
          }

          if (url === '/api/bookings') {
            if (req.method === 'GET') {
              return sendJson(res, 200, readJson('bookings.json'))
            }
            if (req.method === 'POST') {
              const data = await readBody(req)
              writeJson('bookings.json', data)
              return sendJson(res, 200, { success: true, message: 'Bookings saved!' })
            }
          }

          if (url === '/api/data' && req.method === 'GET') {
            return sendJson(res, 200, {
              users: readJson('users.json'),
              bookings: readJson('bookings.json'),
              messages: readJson('messages.json'),
              exportedAt: new Date().toISOString(),
            })
          }

          if (url === '/api/messages') {
            if (req.method === 'GET') {
              return sendJson(res, 200, readJson('messages.json'))
            }
            if (req.method === 'POST') {
              const data = await readBody(req)
              writeJson('messages.json', data)
              return sendJson(res, 200, { success: true, message: 'Message saved!' })
            }
          }

          sendJson(res, 404, { error: 'Not found' })
        } catch (err) {
          sendJson(res, 500, { error: err.message })
        }
      })
    },
  }
}
