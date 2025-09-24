import { http, HttpResponse } from 'msw'

const plants = [
    { id: '1', name: 'Aloe Vera' },
    { id: '2', name: 'Basil' },
    { id: '3', name: 'Tomato' },
]

function generateData(plantId) {
    const now = new Date()
    const points = []
    for (let i = 0; i < 50; i++) {
        const t = new Date(now.getTime() - (50 - i) * 60 * 60 * 1000)
        const seed = Number(plantId)
        points.push({
            timestamp: t.toISOString(),
            moisture: Math.max(0, Math.min(100, 50 + Math.sin(i / 5 + seed) * 20 + (seed * 3) % 5)),
            temperature: Math.max(0, Math.min(50, 22 + Math.cos(i / 6 + seed) * 3 + (seed * 2) % 2)),
        })
    }
    return points
}

export const handlers = [
    http.post('/api/auth/login', async ({ request }) => {
        const body = await request.json()
        if (!body?.password || body.password !== 'password') {
            return HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 })
        }
        return HttpResponse.json({ token: 'mock-jwt-token', user: { id: 'u1', email: body.email } })
    }),

    http.get('/api/plants', () => {
        return HttpResponse.json(plants)
    }),

    http.get('/api/plants/:id/data', ({ params }) => {
        const { id } = params
        return HttpResponse.json(generateData(String(id)))
    }),
]


