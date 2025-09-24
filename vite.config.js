import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function mockApiPlugin() {
    return {
        name: 'mock-api',
        configureServer(server) {
            server.middlewares.use(async (req, res, next) => {
                const url = req.url || ''
                if (!url.startsWith('/api/')) return next()

                // helper: send JSON
                const sendJson = (data, status = 200) => {
                    res.statusCode = status
                    res.setHeader('Content-Type', 'application/json')
                    res.end(JSON.stringify(data))
                }

                // parse JSON body if needed
                const parseBody = async () => {
                    return new Promise((resolve) => {
                        let data = ''
                        req.on('data', (chunk) => (data += chunk))
                        req.on('end', () => {
                            try {
                                resolve(data ? JSON.parse(data) : {})
                            } catch {
                                resolve({})
                            }
                        })
                    })
                }

                // Routes
                if (url === '/api/plants' && req.method === 'GET') {
                    return sendJson([
                        { id: '1', name: 'Aloe Vera' },
                        { id: '2', name: 'Basil' },
                        { id: '3', name: 'Tomato' },
                    ])
                }

                if (url?.startsWith('/api/plants/') && url.endsWith('/data') && req.method === 'GET') {
                    const id = url.split('/')[3]
                    const now = new Date()
                    const points = []
                    for (let i = 0; i < 50; i++) {
                        const t = new Date(now.getTime() - (50 - i) * 60 * 60 * 1000)
                        const seed = Number(id)
                        points.push({
                            timestamp: t.toISOString(),
                            moisture: Math.max(0, Math.min(100, 50 + Math.sin(i / 5 + seed) * 20 + (seed * 3) % 5)),
                            temperature: Math.max(0, Math.min(50, 22 + Math.cos(i / 6 + seed) * 3 + (seed * 2) % 2)),
                        })
                    }
                    return sendJson(points)
                }

                if (url === '/api/auth/login' && req.method === 'POST') {
                    const body = await parseBody()
                    if (body?.password !== 'password') {
                        return sendJson({ message: 'Invalid credentials' }, 401)
                    }
                    return sendJson({ token: 'mock-jwt-token', user: { id: 'u1', email: body?.email || 'user@example.com' } })
                }

                return next()
            })
        },
    }
}

export default defineConfig({
    plugins: [mockApiPlugin(), react()],
})


