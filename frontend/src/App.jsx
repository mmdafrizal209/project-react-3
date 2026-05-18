import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, CheckCircle2, ListTodo, Loader2 } from 'lucide-react';

const API_URL = 'http://localhost:8000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    try {
      const response = await axios.post(API_URL, { title, description });
      setTasks([response.data, ...tasks]);
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error('Error adding task:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(task => task.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Aura Tasks</h1>
        <p>A minimalist task manager powered by Laravel & React</p>
        <div style={{ 
          marginTop: '1rem', 
          fontSize: '0.8rem', 
          color: loading ? 'var(--text-muted)' : (tasks.length > 0 ? 'var(--success)' : 'var(--danger)'),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem'
        }}>
          <div style={{ 
            width: '8px', 
            height: '8px', 
            borderRadius: '50%', 
            backgroundColor: loading ? 'var(--text-muted)' : (tasks.length > 0 ? 'var(--success)' : 'var(--danger)'),
            boxShadow: tasks.length > 0 ? '0 0 8px var(--success)' : 'none'
          }}></div>
          {loading ? 'Connecting to Laravel...' : (tasks.length > 0 ? 'Connected to API' : 'Backend Offline or Empty')}
        </div>
      </header>

      <form className="task-form" onSubmit={addTask}>
        <div className="form-group">
          <label htmlFor="title">Task Title</label>
          <input
            id="title"
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description (Optional)</label>
          <textarea
            id="description"
            rows="2"
            placeholder="Add some details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
          {submitting ? 'Creating...' : 'Add Task'}
        </button>
      </form>

      <div className="task-grid">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>
          <ListTodo size={20} />
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Your Tasks</h2>
          <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.1rem 0.6rem', borderRadius: '1rem', fontSize: '0.8rem' }}>
            {tasks.length}
          </span>
        </div>

        {loading ? (
          <div className="loading">
            <Loader2 className="animate-spin" size={32} style={{ marginBottom: '1rem' }} />
            <p>Loading tasks from API...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="task-card" style={{ justifyContent: 'center', color: 'var(--text-muted)' }}>
            <p>No tasks yet. Start by creating one!</p>
          </div>
        ) : (
          tasks.map((task, index) => (
            <div 
              key={task.id} 
              className="task-card" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="task-info">
                <h3>{task.title}</h3>
                {task.description && <p>{task.description}</p>}
              </div>
              <div className="task-actions">
                <button className="action-btn" title="Complete">
                  <CheckCircle2 size={20} />
                </button>
                <button 
                  className="action-btn delete" 
                  onClick={() => deleteTask(task.id)}
                  title="Delete"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
