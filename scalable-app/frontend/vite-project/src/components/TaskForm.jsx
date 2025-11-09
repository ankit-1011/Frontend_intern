import { useState } from 'react'


export default function TaskForm({ onSubmit }) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')


    const submit = (e) => {
        e.preventDefault()
        if (!title) return
        onSubmit({ title, description })
        setTitle(''); setDescription('')
    }


    return (
        <form onSubmit={submit} className="bg-white p-4 rounded shadow">
            <div className="flex gap-2">
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" className="flex-1 border p-2" />
                <button className="px-3 py-2 bg-blue-600 text-white rounded">Add</button>
            </div>
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description (optional)" className="w-full border p-2 mt-2" />
        </form>
    )
}