
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  // Add a new task
  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };

  // Mark a task as completed or incomplete
  const toggleTask = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Update browser tab title whenever tasks change
  useEffect(() => {
    const completedCount = tasks.filter(
      (task) => task.completed
    ).length;

    document.title = `Tasks: ${completedCount}/${tasks.length} completed`;
  }, [tasks]);

  return (
    <div className="container">
      <h1>My To-Do Application</h1>

      <TodoForm onAddTask={addTask} />

      <TodoList
        tasks={tasks}
        onDeleteTask={deleteTask}
        onToggleTask={toggleTask}
      />
    </div>
  );
}

export default App;
