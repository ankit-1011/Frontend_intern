import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'



export default function Register() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const { register } = useAuth()
    const nav = useNavigate()


    const submit = async (e) => {
        e.preventDefault(); setError('')
        try {
            await register(name, email, password)
            nav('/dashboard')
        } catch (err) {
            setError(err?.response?.data?.message || 'Registration failed')
        }
    }


    return (
        <div className="min-h-screen flex items-center justify-center">
            <form onSubmit={submit} className="w-full max-w-md bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold mb-4">Register</h2>
                {error && <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">{error}</div>}
                <input className="w-full border p-2 mb-3" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
                <input className="w-full border p-2 mb-3" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <input className="w-full border p-2 mb-3" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                <button className="w-full bg-green-600 text-white p-2 rounded">Create account</button>
            </form>
        </div>
    )
}