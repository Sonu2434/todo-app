import React from 'react'

const Minicards = ({ task, index, removeTask }) => {
  return (
    <>
      <div className="task-box">
        <span>{task}</span>
        <button 
          className="remove-btn"
          onClick={() => removeTask(index)}
        >
          Remove
        </button>
      </div>
    </>
  )
}

export default Minicards