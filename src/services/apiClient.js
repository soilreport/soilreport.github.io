export async function apiFetch(path, options = {}) {
    const base = ''
    const response = await fetch(base + path, {
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
        },
        ...options,
    })
    if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Request failed')
    }
    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) return response.json()
    return response.text()
}


