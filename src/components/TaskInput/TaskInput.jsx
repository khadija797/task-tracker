import React, { useState } from 'react'
import './TaskInput.css'

const TaskInput = ({ addTask }) => {

    const [input, setInput] = useState("")

    const handleAdd = () => {
        if (input.trim() === "") return;

        const formattedInput = 
        input.charAt(0).toUpperCase() + input.slice(1)

        addTask(formattedInput)
        setInput("")
    }

const handleKeyDown = (e) => {
    if (e.key === "Enter") {
        handleAdd()
    }
}

  return (
    <div className='task-input'>
        <input 
          type="text"
          placeholder='Enter a Task...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
            <button onClick={handleAdd}>Add</button>
    </div>
  )
}

export default TaskInput