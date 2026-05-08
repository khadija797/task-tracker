import React from 'react'
import './TaskItem.css'
import { FaCheck, FaTrash } from 'react-icons/fa'

const TaskItem = ({ task, toggleTask, deleteTask }) => {
  return (
    <div className='task-item'>
        <span className={task.completed ? "completed" : ""}>{task.text}</span>
        <div className="action">
        <button onClick={() => toggleTask(task.id)} className='complete-btn'><FaCheck /></button>
        <button onClick={() => deleteTask(task.id)} className='delete-btn'><FaTrash /></button>
        </div>
    </div>
  )
}

export default TaskItem