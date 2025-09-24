// Immediate hardcoded responses (no network)
export async function fetchPlants() {
    await new Promise((r) => setTimeout(r, 120))
    return [
        { id: '1', name: 'Aloe Vera' },
        { id: '2', name: 'Basil' },
        { id: '3', name: 'Tomato' },
    ]
}

export async function fetchPlantData(plantId) {
    await new Promise((r) => setTimeout(r, 150))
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


