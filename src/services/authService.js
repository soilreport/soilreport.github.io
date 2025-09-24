// Immediate hardcoded response for login (no network)
export async function loginRequest({ email, password }) {
    await new Promise((r) => setTimeout(r, 150))
    if (password !== 'password') {
        const err = new Error('Invalid credentials')
        err.status = 401
        throw err
    }
    return { token: 'mock-jwt-token', user: { id: 'u1', email } }
}

export async function logoutRequest() {
    return { success: true }
}


