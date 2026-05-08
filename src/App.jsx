import React, { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import TaskInput from './components/TaskInput/TaskInput'
import Filtering from './components/Filtering/Filtering'
import TaskList from './components/TaskList/TaskList'

const App = () => {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks")
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

   const [filter, setFilter] = useState("all")

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
    task.id === id ? {...task, completed: !task.completed } : task
  )
  setTasks(updatedTasks)
  }

  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id)
    setTasks(filteredTasks)
  }

  return (
    <div className='app'>
      <Header />
      <TaskInput addTask={addTask} />
      <Filtering filter={filter} setFilter={setFilter} />
      <TaskList 
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        filter={filter}
      />
    </div>
  )
}

export default App