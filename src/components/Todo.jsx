import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { addTodo,deleteTodo } from '../feature/todo/todoSlice'
const Todo = () => {
    const [input,setInput]=useState("")
    const dispatch=useDispatch();
    const todos=useSelector((state)=>state.todo.todos)

    const handleAdd = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    dispatch(addTodo(input));
    setInput("");
  };
  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
  };
  return (
    <>
    <div className='w-screen h-screen flex justify-center items-start mt-4'>
        <div className='w-120 h-auto bg-stone-300 flex flex-col items-center justify-start gap-4 py-4'>
        <div><h1 className='text-2xl font-bold'>TODO LIST</h1>
        <hr /></div>
        <form action="">
            <input type="text" placeholder='add item...' className='w-90 h-10 border rounded-sm p-2' value={input}
        onChange={(e) => setInput(e.target.value)}/><br />
            <button onClick={handleAdd} type='submit' className='w-20 h-10 bg-gray-900 text-white mt-4 rounded-xl'>ADD</button>
        </form>
        <div >
        <div>
            <ul >
        {todos.map((todo,index) => (
          <div key={index} className='w-90 h-13 bg-gray-200 flex justify-between items-center px-4 text-lg border border-gray-700'>
          <li key={todo.id}>{todo.text}</li>
           <div>
            <button  className='w-15 h-8 bg-white text-gray-700 rounded-xl mr-3 cursor-pointer'>Edit</button>
            <button onClick={()=>handleDelete(todo.id)} className='w-15 h-8 bg-white text-gray-700 rounded-xl cursor-pointer'>Delete</button>
        </div>
          </div>
        ))}
      </ul>
        </div>
       
    </div>
    </div>
    </div>
    </>
  )
}

export default Todo