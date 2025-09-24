import React, { useEffect } from 'react'
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import { useAuthStore } from './store/authStore.js'

function ProtectedRoute({ children }) {
    const token = useAuthStore((s) => s.token)
    if (!token) return <Navigate to="/login" replace />
    return children
}

function Layout({ children }) {
    const navigate = useNavigate()
    const token = useAuthStore((s) => s.token)
    const logout = useAuthStore((s) => s.logout)
    useEffect(() => {
        if (!token) navigate('/login')
    }, [token, navigate])
    return (
        <div className="min-h-full">
            <header className="bg-white shadow">
                <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
                    <Link to="/" className="text-xl font-semibold">Plant Dashboard</Link>
                    <div className="flex items-center gap-3">
                        {token ? (
                            <button onClick={logout} className="px-3 py-1.5 rounded bg-gray-800 text-white hover:bg-gray-700">
                                Logout
                            </button>
                        ) : (
                            <Link to="/login" className="px-3 py-1.5 rounded bg-indigo-600 text-white hover:bg-indigo-500">Login</Link>
                        )}
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
    )
}

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Layout><LoginPage /></Layout>} />
            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <DashboardPage />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}


