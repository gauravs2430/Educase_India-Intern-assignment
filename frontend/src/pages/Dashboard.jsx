import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const role = localStorage.getItem('role');
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/tasks', { title, description });
      setTitle('');
      setDescription('');
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleStatusChange = async (id, currentStatus) => {
    const statuses = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];
    const nextIndex = (statuses.indexOf(currentStatus) + 1) % statuses.length;
    try {
      await api.put(`/tasks/${id}`, { status: statuses[nextIndex] });
      fetchTasks();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="dashboard-page">
      <div className="header">
        <div>
          <h2>Task Dashboard</h2>
          <span className="text-secondary">Logged in as: <strong style={{color: 'var(--accent)'}}>{role}</strong></span>
        </div>
        <button onClick={handleLogout} className="btn-outline">Logout</button>
      </div>

      <div className="glass-container mb-4" style={{ padding: '1.5rem' }}>
        <h3 className="mb-4">Create New Task</h3>
        {error && <p className="error-text mb-4">{error}</p>}
        <form onSubmit={handleCreateTask} className="flex items-center gap-4">
          <input 
            type="text" 
            placeholder="Task Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
            style={{ flex: 1 }}
          />
          <input 
            type="text" 
            placeholder="Description (optional)" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            style={{ flex: 2 }}
          />
          <button type="submit" className="btn-primary">Add Task</button>
        </form>
      </div>

      <div className="task-grid">
        {tasks.map(task => (
          <div key={task.id} className="glass-container task-card">
            <div>
              <div className="task-header">
                <h4>{task.title}</h4>
                <span 
                  className={`badge badge-${task.status.toLowerCase()}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleStatusChange(task.id, task.status)}
                  title="Click to change status"
                >
                  {task.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-secondary mt-2">{task.description || 'No description provided.'}</p>
              {role === 'ADMIN' && task.user && (
                <p className="error-text mt-4">Owner: {task.user.email}</p>
              )}
            </div>
            <div className="flex justify-between items-center mt-4 pt-4" style={{ borderTop: '1px solid var(--glass-border)' }}>
              <span className="text-secondary" style={{ fontSize: '0.75rem' }}>
                {new Date(task.createdAt).toLocaleDateString()}
              </span>
              <button 
                onClick={() => handleDeleteTask(task.id)} 
                className="btn-danger" 
                style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className="text-secondary">No tasks found. Create one above!</div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
