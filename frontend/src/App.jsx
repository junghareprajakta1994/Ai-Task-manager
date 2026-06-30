import { useState, useEffect } from 'react'
import './App.css'
import AddTask from '../components/AddTask'
import TaskList from '../components/TaskList'
import Ai from '../components/Ai'

const API_BASE = '/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(API_BASE)
        if (!response.ok) throw new Error('Failed to load tasks')
        const data = await response.json()
        setTasks(data)
      } catch (error) {
        console.error(error)
      }
    }

    fetchTasks()
  }, [])

  const handleAddTask = async (taskText) => {
    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: taskText }),
      })
      if (!response.ok) throw new Error('Failed to add task')
      const savedTask = await response.json()
      setTasks((prev) => [...prev, savedTask])
    } catch (error) {
      console.error(error)
    }
  }

  const handleDeleteTask = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete task')
      setTasks((prev) => prev.filter((task) => task.id !== id))
    } catch (error) {
      console.error(error)
    }
  }

  const handleCompleteTask = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/${id}/toggle`, {
        method: 'PATCH',
      })
      if (!response.ok) throw new Error('Failed to toggle task')
      const updatedTask = await response.json()
      setTasks((prev) => prev.map((task) =>
        task.id === id ? updatedTask : task
      ))
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="app-container" >
      <h1>🎯 AI-Assisted Task Manager</h1>
      <div className="main-content">
        <div className="left-column">
          <AddTask onAdd={handleAddTask}></AddTask>
          <Ai onAddSuggestion={handleAddTask}></Ai>
        </div>
        <div className="right-column">
          <TaskList tasks={tasks} onDelete={handleDeleteTask} onComplete={handleCompleteTask} onAdd={handleAddTask}></TaskList>
        </div>
      </div>
    </div>
  )
}

export default App;
