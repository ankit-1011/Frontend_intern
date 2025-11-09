import { useEffect, useState } from 'react';
import TaskForm from '../components/TaskForm'; // make sure this path is correct
import api from '../lib/api'; // assuming you have an axios instance

const Task = () => {
  const [q, setQ] = useState('');
  const [tasks, setTasks] = useState([]);

  const fetch = async () => {
    const res = await api.get('/tasks');
    setTasks(res.data);
  };

  useEffect(() => {
    fetch();
  }, []);

  const create = async (payload) => {
    await api.post('/tasks', payload);
    fetch();
  };

  const update = async (id, payload) => {
    await api.put(`/tasks/${id}`, payload);
    fetch();
  };

  const remove = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetch();
  };

  const filtered = tasks.filter(t =>
    t.title.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Tasks</h1>
        <input
          placeholder="Search"
          value={q}
          onChange={e => setQ(e.target.value)}
          className="border p-2"
        />
      </div>

      <div className="mb-4">
        <TaskForm onSubmit={create} />
      </div>

      <div className="grid gap-3">
        {filtered.map(task => (
          <div key={task.id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{task.title}</h3>
                <p className="text-sm">{task.description}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    update(task.id, {
                      title: task.title + ' (edited)',
                      description: task.description,
                    })
                  }
                  className="px-2 py-1 border rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => remove(task.id)}
                  className="px-2 py-1 border rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Task;