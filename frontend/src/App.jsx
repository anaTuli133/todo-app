import { useState, useEffect } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [task, setTask] = useState('')
  const [priority, setPriority] = useState('low')
  const [image, setImage] = useState(null)
  const [isUpdate, setIsUpdate] = useState(false)
  const [updateId, setUpdateId] = useState(null)

  const fetchTodos = async () => {
    const res = await fetch('https://todo-app-2-6n3t.onrender.com/todos')
    const data = await res.json()
    setTodos(data)
  }

  const handleSubmit = async () => {
    if (!task) return

    if (isUpdate) {
      await fetch(`https://todo-app-2-6n3t.onrender.com/todos/${updateId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task, priority })
      })
      setIsUpdate(false)
      setUpdateId(null)
    } else {
      const formData = new FormData()
      formData.append('task', task)
      formData.append('priority', priority)
      if (image) formData.append('image', image)

      await fetch('https://todo-app-2-6n3t.onrender.com/create/todo', {
        method: 'POST',
        body: formData
      })
    }

    setTask('')
    setPriority('low')
    setImage(null)
    fetchTodos()
  }

  const handleDelete = async (id) => {
    await fetch(`https://todo-app-2-6n3t.onrender.com/todos/${id}`, { method: 'DELETE' })
    fetchTodos()
  }

  const handleEdit = (todo) => {
    setTask(todo.task)
    setPriority(todo.priority)
    setIsUpdate(true)
    setUpdateId(todo._id)
  }

  useEffect(() => { fetchTodos() }, [])

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>📝 Todo App</h1>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          value={task}
          onChange={e => setTask(e.target.value)}
          placeholder="Add new task.."
          style={{ flex: 1, padding: '8px' }}
        />
        <select value={priority} onChange={e => setPriority(e.target.value)} style={{ padding: '8px' }}>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <input type="file" onChange={e => setImage(e.target.files[0])} />
        <button onClick={handleSubmit} style={{ padding: '8px 16px' }}>
          {isUpdate ? 'Update' : 'Submit'}
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo._id} style={{
            padding: '10px',
            marginBottom: '8px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}>
            <span>{todo.task} ==== {todo.priority} ------ {todo.status}</span>
            <span style={{ fontSize: '11px', color: '#999', display: 'block', marginTop: '4px' }}>
              {new Date(todo.createdAt).toLocaleString('en-US')}
            </span>
            {todo.path && (
              <div>
                {todo.path.match(/\.(mp4|wmv|avi|mov)$/i)
                  ? <video width={200} controls src={`https://todo-app-2-6n3t.onrender.com/${todo.path}`} style={{ marginTop: '8px', display: 'block' }} />
                  : <img src={`https://todo-app-2-6n3t.onrender.com/${todo.path}`} alt="todo" width={50} style={{ marginTop: '8px' }} />
                }
              </div>
            )}
            <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
              <button onClick={() => handleDelete(todo._id)} style={{ background: 'red', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer' }}>Delete</button>
              <button onClick={() => handleEdit(todo)} style={{ background: 'green', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer' }}>Edit</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App