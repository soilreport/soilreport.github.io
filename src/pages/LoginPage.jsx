import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '../hooks/useAuth.js'
import { useAuthStore } from '../store/authStore.js'

export default function LoginPage() {
    const [email, setEmail] = useState('demo@plants.io')
    const [password, setPassword] = useState('password')
    const navigate = useNavigate()
    const { mutateAsync, isPending, error } = useLogin()
    const token = useAuthStore((s) => s.token)

    async function handleSubmit(e) {
        e.preventDefault()
        await mutateAsync({ email, password })
        navigate('/')
    }

    if (token) {
        navigate('/')
    }

    return (
        <div className="flex items-center justify-center py-12">
            <div className="w-full max-w-md space-y-6">
                <h1 className="text-2xl font-semibold text-center">Login</h1>
                <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            className="w-full rounded border px-3 py-2"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full rounded border px-3 py-2"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {error && <p className="text-sm text-red-600">{error.message}</p>}
                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full rounded bg-indigo-600 text-white py-2 hover:bg-indigo-500 disabled:opacity-60"
                    >
                        {isPending ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <p className="text-center text-sm text-gray-500">Use any email and "password" to demo.</p>
            </div>
        </div>
    )
}


