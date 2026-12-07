import { useCallback, useEffect, useMemo, useState } from "react";
import TaskCard from "./components/TaskCard.jsx";
import TaskFilter from "./components/TaskFilter.jsx";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("all"); // "all" | "pending" | "completed"
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Load tasks when the component mounts
  useEffect(() => {
    let cancelled = false;

    async function loadTasks() {
      try {
        const response = await fetch(`${API_URL}/tasks`);

        if (!response.ok) {
          throw new Error("Failed to load tasks");
        }

        const data = await response.json();
        if (!cancelled) {
          setTasks(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load tasks");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadTasks();
    return () => {
      cancelled = true;
    };
  }, []);

  // Create a new task
  const addTask = useCallback(
    async (event) => {
      event.preventDefault();
      setError("");
      setSubmitting(true);

      try {
        const response = await fetch(`${API_URL}/tasks`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            description,
            completed: false,
            due_date: null,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to create task");
        }

        const newTask = await response.json();

        setTasks((previousTasks) => [...previousTasks, newTask]);
        setTitle("");
        setDescription("");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to create task");
      } finally {
        setSubmitting(false);
      }
    },
    [title, description]
  );

  const handleFilterChange = useCallback((next) => {
    setFilter(next);
  }, []);

  const counts = useMemo(() => {
    let completed = 0;
    for (const task of tasks) {
      if (task.completed) completed += 1;
    }
    const pending = tasks.length - completed;
    return { all: tasks.length, pending, completed };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "completed":
        return tasks.filter((task) => task.completed);
      case "pending":
        return tasks.filter((task) => !task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="app-header">
        <p className="app-header__eyebrow">Personal workspace</p>
        <h1 className="app-header__title">Task Manager</h1>
        <p className="app-header__subtitle">
          Keep track of what needs doing and what&apos;s done.
        </p>
      </header>

      <main id="main-content" className="app-main">
        <section className="panel panel--form" aria-labelledby="add-task-heading">
          <div className="panel__header">
            <h2 id="add-task-heading" className="panel__title">
              Add a new task
            </h2>
            <p className="panel__hint">Fields marked with * are required.</p>
          </div>

          <form className="task-form" onSubmit={addTask}>
            <div className="field">
              <label className="field__label" htmlFor="task-title">
                Title <span className="field__required" aria-hidden="true">*</span>
              </label>
              <input
                id="task-title"
                name="title"
                className="field__input"
                type="text"
                placeholder="e.g. Prepare weekly report"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                autoComplete="off"
                maxLength={120}
              />
            </div>

            <div className="field">
              <label className="field__label" htmlFor="task-description">
                Description <span className="field__required" aria-hidden="true">*</span>
              </label>
              <textarea
                id="task-description"
                name="description"
                className="field__input field__input--textarea"
                placeholder="Add a few details about this task..."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
                rows={4}
                maxLength={500}
              />
            </div>

            <div className="task-form__actions">
              <button
                type="submit"
                className="btn btn--primary"
                disabled={submitting}
              >
                {submitting ? "Adding..." : "Add task"}
              </button>
            </div>
          </form>

          {error && (
            <p className="status-message status-message--error" role="alert" aria-live="polite">
              <span className="status-message__icon" aria-hidden="true">!</span>
              <span>{error}</span>
            </p>
          )}
        </section>

        <section className="panel panel--list" aria-labelledby="tasks-heading">
          <div className="panel__header panel__header--row">
            <div>
              <h2 id="tasks-heading" className="panel__title">
                Your tasks
              </h2>
              <p className="panel__hint">
                {tasks.length === 0
                  ? "Nothing here yet."
                  : `${counts.pending} pending, ${counts.completed} completed.`}
              </p>
            </div>
            <TaskFilter value={filter} onChange={handleFilterChange} counts={counts} />
          </div>

          <div className="task-list-region" aria-live="polite" aria-busy={loading}>
            {loading ? (
              <p className="status-message status-message--muted">
                <span className="spinner" aria-hidden="true" />
                <span>Loading tasks...</span>
              </p>
            ) : tasks.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state__title">No tasks yet</p>
                <p className="empty-state__text">
                  Add your first task using the form above.
                </p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state__title">No {filter} tasks</p>
                <p className="empty-state__text">
                  Try a different filter to see more tasks.
                </p>
              </div>
            ) : (
              <ul className="task-list" aria-label={`${filter} tasks`}>
                {filteredTasks.map((task, index) => (
                  <li key={task.id ?? `task-${index}`} className="task-list__item">
                    <TaskCard task={task} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>
          <span className="app-footer__dot" aria-hidden="true" />
          Connected to <span className="app-footer__api">{API_URL}</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
