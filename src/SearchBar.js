// import React, { useState } from 'react'

// const SearchBar = () => {

//   const [task, setTask] = useState("")

//   function writeTask(e) {
//     setTask(e.target.value)
//     console.log(e.target.value)
//   }

//   // add function
//   function add() {
//     if (task.trim() === "") return
//     console.log("Task Added:", task)
//     setTask("")   // clear input after adding
//   }

//   return (
//     <div>
//       <input
//         type="text"
//         className="input"
//         placeholder="Enter your task"
//         value={task}
//         onChange={writeTask}
//       />
//       <button className="button" onClick={add}>
//         Add
//       </button>
//     </div>
//   )
// }

// export default SearchBar

import React, { useState } from 'react'

const SearchBar = ({ addTask }) => {

  const [task, setTask] = useState("")

  function writeTask(e) {
    setTask(e.target.value)
    console.log(e.target.value)
  }

  function add() {
    if (task.trim() === "") return
    addTask(task)
    setTask("")
  }

  return (
    <div className="input-container">   {/* ✅ Added wrapper */}
      <input
        type="text"
        className="input"
        placeholder="Enter your task"
        value={task}
        onChange={writeTask}
      />
      <button className="button" onClick={add}>
        Add
      </button>
    </div>
  )
}

export default SearchBar