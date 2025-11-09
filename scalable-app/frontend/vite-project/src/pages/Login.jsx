import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'



export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const { login } = useAuth()
    const nav = useNavigate()


    const submit = async (e) => {
        e.preventDefault(); setError('')
        try {
            await login(email, password)
            nav('/dashboard')
        } catch (err) {
            setError(err?.response?.data?.message || 'Login failed')
        }
    }


    return (
        <div className="min-h-screen flex items-center justify-center">
            <form onSubmit={submit} className="w-full max-w-md bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold mb-4">Login</h2>
                {error && <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">{error}</div>}
                <input className="w-full border p-2 mb-3" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <input className="w-full border p-2 mb-3" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                <button className="w-full bg-blue-600 text-white p-2 rounded">Login</button>
                <div className="mt-3 text-sm">No account? <Link to="/register" className="text-blue-600">Register</Link></div>
            </form>
        </div>
    )
}