import { Link } from 'react-router-dom'
import { useAuth } from '../context/authContext'



export default function Dashboard() {
    const { user, logout } = useAuth()


    return (
        <div className="p-6 max-w-4xl mx-auto">
            <header className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <div className="flex items-center gap-4">
                    <div>{user?.email}</div>
                    <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
                </div>
            </header>


            <section className="bg-white p-4 rounded shadow mb-4">
                <h2 className="text-xl font-semibold">Profile</h2>
                <p className="text-sm mt-2">Name: {user?.name || '—'}</p>
                <p className="text-sm">Email: {user?.email}</p>
            </section>


            <section className="bg-white p-4 rounded shadow">
                <h2 className="text-xl font-semibold">Quick Links</h2>
                <div className="mt-3">
                    <Link to="/dashboard/tasks" className="text-blue-600">Manage Tasks</Link>
                </div>
            </section>
        </div>
    )
}