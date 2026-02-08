import React from 'react'
import './tosoForm.css'
const todoForm = () => {
  return (
    <div className='todo'>
        <h1>Todo App</h1>
       <form action="" className='todo-form'>
        <input type="text" className='input-text' placeholder='what is your plan to day?'/>
        <button>Add Task</button>
       </form>
      
    </div>
  )
}

export default todoForm
