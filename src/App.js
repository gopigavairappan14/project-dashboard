import React, { useState } from "react";
import "./App.css";

const statuses = ["Pending", "In Progress", "Completed"];

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), name: newTask, status: "Pending" }
    ]);
    setNewTask("");
  };

  const moveTask = (id, newStatus) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  return (
    <div className="app">
      <h1>Project Management Dashboard</h1>

      <div className="task-input">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="board">
        {statuses.map(status => (
          <div className="column" key={status}>
            <h2>{status}</h2>

            {tasks
              .filter(task => task.status === status)
              .map(task => (
                <div className="task-card" key={task.id}>
                  <p>{task.name}</p>

                  <div className="actions">
                    {statuses.map(s => (
                      s !== status && (
                        <button
                          key={s}
                          onClick={() => moveTask(task.id, s)}
                        >
                          Move to {s}
                        </button>
                      )
                    ))}
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
