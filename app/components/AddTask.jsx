'use client';
import { useState } from "react"




const AddTask = ({AddTodo, SetTodos}) => {
    
    const[Todo, setTodo]=useState(''); 
    const[error, setError]=useState(null);

    const inputAdd=(e)=>{
      e.preventDefault(); //this stops the refreshing
      const task=Todo.trim(); 
      if(task !==''){
        AddTodo(Todo);
       setTodo('');
       setError(null);
      } else{
        setError('please add Task!');
      };
    };

  return (
  
    <form onSubmit={inputAdd}>
      
    <div className=" flex flex-col items-center space-y-6 mb-4">
    <span className="text-red-600 mb-0">
         {error}
      </span>
        {/* text-section */}
        <input type="text" placeholder="Add Todo" value={Todo} className="input input-neutral" onChange={(e)=>setTodo(e.target.value)}/>
        
        {/* submit-section */}
        <button className="btn mb-3 rounded-md hover:bg-gray-200" type="submit">Add Task +</button>
        
    </div>
    </form>
  )}

export default AddTask