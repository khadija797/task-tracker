import React from 'react'
import './TaskList.css'
import TaskItem from '../TaskItem/TaskItem'

const TaskList = ({ tasks, toggleTask, deleteTask, filter }) => {

    const filteredTasks = tasks.filter((task) => {
        if ( filter === "completed") return task.completed
        if ( filter === "pending") return !task.completed
        return true
    })

    if (filteredTasks.length === 0) {
        let message = "";

        if(filter === "all") {
            message = "No Tasks Yet"
        }

        else if (filter === "completed") {
            message = "No Completed Tasks"
        }

        else if (filter === "pending") {
            message = "No Pending Tasks"
        }

        return <p className='empty-state'>{message}</p>
    }

  return (
    <div>
        <div className="task-list">
          {filteredTasks.map((task) => (
            <TaskItem 
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))}
        </div>
    </div>
  )
}

export default TaskList