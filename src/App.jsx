
import { useState, useEffect } from "react";
import Login from "./Login";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks
    ? JSON.parse(savedTasks)
    : [
        { id: 1, title: "Complete internship project", status: "To Do" },
        { id: 2, title: "Learn React basics", status: "In Progress" },
        { id: 3, title: "Create portfolio", status: "Completed" },
      ];
});
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
  const [newTask, setNewTask] = useState("");
const [currentPage, setCurrentPage] = useState("Dashboard");
const [username, setUsername] = useState(() => {
  return localStorage.getItem("username") || "TaskBuddy User";
});
const saveUsername = () => {
  localStorage.setItem("username", username);
  alert("Username saved successfully!");
};
const [darkMode, setDarkMode] = useState(false);
const [filter, setFilter] = useState("All");
  function addTask() {
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask, status: "To Do" },
    ]);

    setNewTask("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function changeStatus(id, status) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  const statuses = ["To Do", "In Progress", "Completed"];
const totalTasks = tasks.length;

const completedTasks = tasks.filter(
  (task) => task.status === "Completed"
).length;

const pendingTasks = tasks.filter(
  (task) => task.status !== "Completed"
).length;
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
   <div className={darkMode ? "app dark-mode" : "app"}>
      <aside className="sidebar">
       <h2>TaskBuddy</h2>

<button onClick={() => setCurrentPage("Dashboard")}>
  Dashboard
</button>

<button onClick={() => setCurrentPage("My Tasks")}>
  My Tasks
</button>

<button onClick={() => setCurrentPage("Settings")}>
  Settings
</button>
        <button onClick={() => setIsLoggedIn(false)}>
          Logout
        </button>
      </aside>

      <main className="main">
        <h1>My Dashboard</h1>
        <p>Manage your daily tasks easily.</p>
<div className="stats-container">

  <div className="stat-card">
    <h3>Total Tasks</h3>
    <h2>{totalTasks}</h2>
  </div>

  <div className="stat-card">
    <h3>Completed Tasks</h3>
    <h2>{completedTasks}</h2>
  </div>

  <div className="stat-card">
    <h3>Pending Tasks</h3>
    <h2>{pendingTasks}</h2>
  </div>

</div>
        <div className="add-task">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />

          <button onClick={addTask}>+ Add Task</button>
        </div>

       <div className="task-board">
  {statuses
    .filter((status) => filter === "All" || filter === status)
    .map((status) => (
      <div className="task-column" key={status}>
        <h3>{status}</h3>

        {tasks
          .filter((task) => task.status === status)
          .map((task) => (
            <div className="task-card" key={task.id}>
              <h4>{task.title}</h4>

              <select
                value={task.status}
                onChange={(e) =>
                  changeStatus(task.id, e.target.value)
                }
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          ))}
      </div>
    ))}
</div>
        {currentPage === "My Tasks" && (
      
  <div className="my-tasks-page">
    <h1>My Tasks</h1>
    <div className="task-filters">
  <button onClick={() => setFilter("All")}>All Tasks</button>
  <button onClick={() => setFilter("To Do")}>To Do</button>
  <button onClick={() => setFilter("In Progress")}>In Progress</button>
  <button onClick={() => setFilter("Completed")}>Completed</button>
</div>
    <p>View and manage all your tasks here.</p>
{tasks
  .filter((task) => filter === "All" || task.status === filter)
  .map((task) => (
    <div key={task.id} className="task-card">
      <h3>{task.title}</h3>
      <p>Status: {task.status}</p>
    </div>
  ))}
  </div>
        )}
        {currentPage === "Settings" && (
  <div className="settings-page">
    <h1>Settings</h1>
    <p>Manage your account settings.</p>

    <h3>Account Settings</h3>
    <input
  type="text"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  placeholder="Enter username"
/>
<button onClick={saveUsername}>
  Save Username
</button>

    <h3>Application</h3>
    <div>
  <h4>Appearance</h4>

  <button onClick={() => setDarkMode(false)}>
    Light Mode ☀️
  </button>

  <button onClick={() => setDarkMode(true)}>
    Dark Mode 🌙
  </button>
</div>
    <p>Task Management Dashboard</p>
  </div>
)}
      </main>
    </div>
  );
}

export default App;
