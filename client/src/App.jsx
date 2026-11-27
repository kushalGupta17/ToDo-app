
import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

async function request(path = '', options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error('Request failed');
  }

  return response.json();
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    request('', { signal: controller.signal })
      .then((data) => {
        setTasks(data);
        setError('');
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError('Could not connect to the backend.');
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const performAction = async (action) => {
    if (busy) return;

    setBusy(true);
    setError('');

    try {
      await action();
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const addTask = (e) => {
    e.preventDefault();

    const title = newTask.trim();
    if (!title) return;

    performAction(async () => {
      const task = await request('', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });

      setTasks((prev) => [task, ...prev]);
      setNewTask('');
    });
  };

  const toggleTask = (id) => {
    performAction(async () => {
      const updated = await request(`/${id}/toggle`, {
        method: 'PATCH',
      });

      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? updated : task
        )
      );
    });
  };

  const deleteTask = (id) => {
    performAction(async () => {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );
    });
  };

  const saveEdit = (id) => {
    const title = editText.trim();
    if (!title) return;

    performAction(async () => {
      const updated = await request(`/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });

      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? updated : task
        )
      );

      setEditingId(null);
      setEditText('');
    });
  };

  const clearCompleted = () => {
    performAction(async () => {
      const completed = tasks.filter((task) => task.completed);

      const results = await Promise.allSettled(
        completed.map(async (task) => {
          const response = await fetch(
            `${API_URL}/${task._id}`,
            { method: 'DELETE' }
          );

          if (!response.ok) {
            throw new Error('Delete failed');
          }

          return task._id;
        })
      );

      const deletedIds = results
        .filter((result) => result.status === 'fulfilled')
        .map((result) => result.value);

      setTasks((prev) =>
        prev.filter((task) => !deletedIds.includes(task._id))
      );

      if (results.some((result) => result.status === 'rejected')) {
        throw new Error('Some tasks could not be deleted');
      }
    });
  };

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const active = total - completed;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const filters = [
    { id: 'all', label: 'All Tasks', icon: '▦', count: total },
    { id: 'active', label: 'Active', icon: '◷', count: active },
    { id: 'completed', label: 'Completed', icon: '✓', count: completed },
  ];

  return (
    <div className="tf-app">

      <aside className="tf-sidebar">
        <div className="tf-brand">
          <div className="tf-logo">✓</div>
          <span>TaskFlow<span className="tf-dot">.</span></span>
        </div>

        <p className="tf-sidebar-label">WORKSPACE</p>

        <nav className="tf-navigation">
          {filters.map((item) => (
            <button
              key={item.id}
              className={`tf-nav-button ${
                filter === item.id ? 'is-active' : ''
              }`}
              onClick={() => setFilter(item.id)}
            >
              <span className="tf-nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              <span className="tf-nav-count">{item.count}</span>
            </button>
          ))}
        </nav>

        <div className="tf-profile">
          <div className="tf-avatar">K</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal account</small>
          </div>
        </div>
      </aside>

      <main className="tf-main">

        <header className="tf-header">
          <div>
            <p className="tf-breadcrumb">WORKSPACE / OVERVIEW</p>
            <h1>My Tasks</h1>
          </div>

          <div className="tf-date">
            <span>Today</span>
            <strong>
              {new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </strong>
          </div>
        </header>

        <section className="tf-hero">
          <div className="tf-hero-content">
            <p>YOUR PERSONAL WORKSPACE</p>
            <h2>Make today count.</h2>
            <span>
              Stay focused, stay organized, and get things done.
            </span>
          </div>

          <div className="tf-hero-art" aria-hidden="true">
            <div className="tf-art-circle">
              <div className="tf-art-check">✓</div>
            </div>
            <span className="tf-sparkle">✦</span>
          </div>
        </section>

        {error && (
          <div className="tf-error">
            <span>{error}</span>
            <button onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        )}

        <section className="tf-stats">
          <div className="tf-stat-card">
            <div className="tf-stat-icon purple">▦</div>
            <div>
              <p>Total Tasks</p>
              <h3>{total}</h3>
            </div>
          </div>

          <div className="tf-stat-card">
            <div className="tf-stat-icon orange">◷</div>
            <div>
              <p>In Progress</p>
              <h3>{active}</h3>
            </div>
          </div>

          <div className="tf-stat-card">
            <div className="tf-stat-icon green">✓</div>
            <div>
              <p>Completed</p>
              <h3>{completed}</h3>
            </div>
          </div>
        </section>

        <section className="tf-progress-card">
          <div className="tf-progress-heading">
            <div>
              <h3>Your progress</h3>
              <p>Every completed task is a step forward.</p>
            </div>
            <strong>{progress}%</strong>
          </div>

          <div
            className="tf-progress-track"
            role="progressbar"
            aria-label="Task completion"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="tf-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        <section className="tf-task-card">
          <div className="tf-section-heading">
            <div>
              <h2>Task List</h2>
              <p>Manage your daily activities</p>
            </div>

            {completed > 0 && (
              <button
                className="tf-clear"
                onClick={clearCompleted}
                disabled={busy}
              >
                Clear completed
              </button>
            )}
          </div>

          <form className="tf-add-form" onSubmit={addTask}>
            <span className="tf-add-icon">+</span>
            <input
              type="text"
              aria-label="New task"
              placeholder="What needs to be done?"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />

            <button
              type="submit"
              disabled={busy || loading || !newTask.trim()}
            >
              + Add Task
            </button>
          </form>

          <div className="tf-tabs">
            {filters.map((item) => (
              <button
                key={item.id}
                className={filter === item.id ? 'is-active' : ''}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="tf-task-list">
            {loading ? (
              <div className="tf-empty">
                <div className="tf-empty-icon">◌</div>
                <h3>Loading tasks...</h3>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="tf-empty">
                <div className="tf-empty-icon">✓</div>
                <h3>No tasks here</h3>
                <p>
                  {filter === 'all'
                    ? 'Add your first task to get started.'
                    : 'Tasks matching this filter will appear here.'}
                </p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  className={`tf-task-row ${
                    task.completed ? 'is-completed' : ''
                  }`}
                  key={task._id}
                >
                  <button
                    className={`tf-checkbox ${
                      task.completed ? 'is-checked' : ''
                    }`}
                    onClick={() => toggleTask(task._id)}
                    disabled={busy}
                    aria-label="Toggle task completion"
                    aria-pressed={task.completed}
                  >
                    {task.completed ? '✓' : ''}
                  </button>

                  {editingId === task._id ? (
                    <form
                      className="tf-edit-form"
                      onSubmit={(e) => {
                        e.preventDefault();
                        saveEdit(task._id);
                      }}
                    >
                      <input
                        aria-label="Edit task"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        autoFocus
                      />

                      <button
                        className="tf-save"
                        disabled={busy || !editText.trim()}
                      >
                        Save
                      </button>

                      <button
                        type="button"
                        className="tf-cancel"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <>
                      <div className="tf-task-info">
                        <strong>{task.title}</strong>
                        <small>
                          {task.createdAt
                            ? new Date(task.createdAt).toLocaleDateString('en-IN')
                            : ''}
                        </small>
                      </div>

                      <span
                        className={`tf-status ${
                          task.completed ? 'done' : 'pending'
                        }`}
                      >
                        {task.completed ? 'Completed' : 'Active'}
                      </span>

                      <div className="tf-actions">
                        <button
                          className="tf-edit"
                          title="Edit task"
                          aria-label="Edit task"
                          disabled={busy}
                          onClick={() => {
                            setEditingId(task._id);
                            setEditText(task.title);
                          }}
                        >
                          ✎
                        </button>

                        <button
                          className="tf-delete"
                          title="Delete task"
                          aria-label="Delete task"
                          disabled={busy}
                          onClick={() => deleteTask(task._id)}
                        >
                          ×
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>

          <div className="tf-task-footer">
            <span>{active} tasks remaining</span>
            <span>{completed} completed</span>
          </div>
        </section>

        <footer className="tf-footer">
          Small steps. Big progress. <span>✦</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
