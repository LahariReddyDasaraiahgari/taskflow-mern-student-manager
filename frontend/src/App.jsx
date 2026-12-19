
import { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setError("");
      const response = await API.get("/tasks");
      setTasks(response.data);
    } catch (err) {
      setError("Unable to load tasks. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      await API.post("/tasks", {
  title: title.trim(),
  description: description.trim(),
  priority,
  dueDate: dueDate || null
});
const taskData = {
  title: title.trim(),
  description: description.trim(),
  priority,
  dueDate: dueDate || null
};

if (editingId) {
  await API.put(`/tasks/${editingId}`, taskData);
} else {
  await API.post("/tasks", taskData);
}
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
      setEditingId(null);

      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add task.");
    }
  };
  const startEdit = (task) => {
  setEditingId(task._id);
  setTitle(task.title);
  setDescription(task.description || "");
  setPriority(task.priority);
  setDueDate(
    task.dueDate ? task.dueDate.slice(0, 10) : ""
  );

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

  const toggleTask = async (task) => {
    try {
      await API.put(`/tasks/${task._id}`, {
        status: task.status === "Completed" ? "Pending" : "Completed"
      });
      await fetchTasks();
    } catch (err) {
      setError("Unable to update task.");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" || task.status === filter;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app">
      <header className="header">
        <div className="brand">TaskFlow</div>
        <span>Student Task Manager</span>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>Manage your tasks with ease.</h1>
            <p>Stay organized, focused, and productive every day.</p>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <p>Pending Tasks</p>
            <h2>{pendingCount}</h2>
          </div>

          <div className="stat-card">
            <p>Completed Tasks</p>
            <h2>{completedCount}</h2>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel">
            <h2>{editingId ? "Edit Task" : "Add a New Task"}</h2>
            <p className="muted">Enter the details of your task.</p>

            <form onSubmit={addTask}>
              <label>Task Title</label>
              <input
                type="text"
                placeholder="e.g. Complete assignment"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Add a short description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                rows="3"
              />

              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <label>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />

              <button className="primary-btn" type="submit">
  {editingId ? "Update Task" : "+ Add Task"}
</button>

{editingId && (
  <button
    className="delete-btn"
    type="button"
    onClick={() => {
      setEditingId(null);
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDueDate("");
    }}
  >
    Cancel Editing
  </button>
)}
            </form>
          </div>

          <div className="panel task-panel">
            <div className="task-heading">
              <div>
                <h2>My Tasks</h2>
                <p className="muted">Your latest activities.</p>
              </div>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="filters">
              {["All", "Pending", "Completed"].map((item) => (
                <button
                  key={item}
                  className={filter === item ? "filter active" : "filter"}
                  onClick={() => setFilter(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>

            {error && <p className="error">{error}</p>}

            {loading ? (
              <p className="muted">Loading tasks...</p>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <h3>No tasks found</h3>
                <p>Add a task to get started!</p>
              </div>
            ) : (
              <div className="task-list">
                {filteredTasks.map((task) => (
                  <div className="task-card" key={task._id}>
                    <div className="task-info">
                      <div className="task-title-row">
                        <h3
                          className={
                            task.status === "Completed" ? "done" : ""
                          }
                        >
                          {task.title}
                        </h3>
                        <span className={`priority ${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                      </div>

                      <p>{task.description || "No description"}</p>

                      {task.dueDate && (
                        <small>
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </small>
                      )}
                    </div>

                    <div className="task-actions">
                      <button
                        className="complete-btn"
                        type="button"
                        onClick={() => toggleTask(task)}
                      >
                        {task.status === "Completed" ? "Undo" : "Complete"}
                      </button>
                      <button
  className="complete-btn"
  type="button"
  onClick={() => startEdit(task)}
>
  Edit
</button>
                      <button
                        className="delete-btn"
                        type="button"
                        onClick={() => deleteTask(task._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
