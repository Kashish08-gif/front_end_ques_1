import React, { useState } from 'react';
import './index.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [editingIndex, setEditingIndex] = useState(null);

  const handleAddTask = () => {
    if (!title.trim()) return;
    const newTask = { title, description, priority, completed: false };

    if (editingIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editingIndex] = newTask;
      setTasks(updatedTasks);
      setEditingIndex(null);
    } else {
      setTasks([...tasks, newTask]);
    }

    setTitle('');
    setDescription('');
    setPriority('medium');
  };

  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    const task = tasks[index];
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setEditingIndex(index);
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>
      <div>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button className="add" onClick={handleAddTask}>
          {editingIndex !== null ? 'Update' : 'Add'} Task
        </button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li key={index} className={`task ${task.priority}`}>
            <div className={`task-title ${task.completed ? 'line-through' : ''}`}>
              {task.title}
            </div>
            <div className={task.completed ? 'line-through' : ''}>
              {task.description}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#555' }}>
              Priority: {task.priority}
            </div>
            <div style={{ marginTop: '0.5rem' }}>
              <button className="complete" onClick={() => toggleComplete(index)}>
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button className="edit" onClick={() => handleEdit(index)}>
                Edit
              </button>
              <button className="delete" onClick={() => handleDelete(index)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
