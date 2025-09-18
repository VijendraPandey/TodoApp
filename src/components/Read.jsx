import React from 'react'
import { toast } from 'react-toastify';

const Read = (props) => {

  const todos = props.todos;
  const setTodos = props.setTodos;

  const handleDelete = (id) => {
    const newTodos = todos.filter((todo)=>todo.id != id);
    setTodos(newTodos);
    toast.error("Todo Deleted!"); 
  }

  const renderTodos = todos.map((todo)=>{
        return <li key={todo.id} className=" mb-4 p-4 bg-gray-900 flex justify-between" ><span className='text-xl font-thin'>{todo.title}</span> <button className='font-thin text-red-400 text-sm' onClick={() => handleDelete(todo.id)} >Delete</button> </li>
    })

  return (
    <div className='w-[40%] p-10'>
      <h1 className='mb-10 text-5xl font-thin'><span className="text-pink-400">Pending</span> Todos</h1>
        <ol>{renderTodos}</ol>
    </div>
  )
}

export default Read