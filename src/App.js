// 
import './App.css';
import SearchBar from './SearchBar';
import Minicards from './Minicards';
import React, { useState } from 'react'

const App = () => {

  const [tasks, setTasks] = useState([])

  function addTask(task) {
    setTasks([...tasks, task])
  }

  function removeTask(index) {
    const updated = tasks.filter((_, i) => i !== index)
    setTasks(updated)
  }

  return (
    <div>
      <div className='Card'>
        <h1 className='heading'>To-Do App</h1>

        <SearchBar addTask={addTask} />

        {tasks.map((t, i) => (
          <Minicards key={i} task={t} index={i} removeTask={removeTask} />
        ))}

      </div>
    </div>
  )
}

export default App