import React from 'react'
import './Filtering.css'

const Filtering = ({ filter, setFilter }) => {
  return (
    <div className='filtering'>
        <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
        <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>Completed</button>
        <button className={filter === "pending" ? "active" : ""} onClick={() => setFilter("pending")}>Pending</button>
    </div>
  )
}

export default Filtering