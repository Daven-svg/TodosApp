// "use client";
import React, { useState } from 'react'
import AddTask from './AddTask'
import { GoTrash } from "react-icons/go";
import { FiEdit } from "react-icons/fi";

const TodoList = ({Todos, SetTodos}) => {
  // Todos.map(())
  const [OpenModal, SetOpenModal]=useState(false);
  const[EditTask, SetEditTask]=useState("");
  const[EditId, SetEditId]=useState(null);

  // togglebutton for finished task function
  const ToggleButton=(id)=>{
     SetTodos(
      Todos.map((Task)=>{
      if(Task.id===id){
        return {...Task,completed:!Task.completed} ;
        
      }
      return Task;
      })
     )
  }
  // delete function

  const DeleteTask=(id)=>{
    SetTodos(Todos.filter((Todo)=>Todo.id !==id ))

  }
  // function to call modal
  const handleTaskEdit=(Todo)=>{
    SetEditTask(Todo.text);
    SetEditId(Todo.id);
    SetOpenModal(true);
  }
  // update function
  const UpdateTask=()=>{
     SetTodos(
      Todos.map((Todo)=>
      {
        if(EditId===Todo.id){
          return{...Todo, text:EditTask}
          }
        return Todo;
        
      })
      
     )
      SetOpenModal('');
      SetEditId(null);
  }



  return (
  <div className="overflow-x-auto mt-4">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th className='flex justify-center pl-9'> </th>
        <th>Task</th>
        <th>Action</th>
      </tr>
    </thead>
    
    <tbody>
      {/* Todo table*/}
      {Todos.map((Todo)=>(
        <tr key={Todo.id}> 
        <th className='flex justify-center '>
            <input type="checkbox"
             className="checkbox"
              checked={Todo.completed}
              onChange={()=>ToggleButton(Todo.id)}/>
        </th>

        <td className={`text-md ${Todo.completed?"line-through text-gray-500":""}`}>{Todo.text}</td>

       <td className=' flex flex-row gap-3 '>
        <FiEdit size={15} 
        className='text-blue-700 cursor-pointer'
        onClick={()=>handleTaskEdit(Todo)} />

        {/* editing modal*/}
        <dialog className={`modal ${OpenModal? "modal-open":""} `}>
          <div className="modal-box ">
            <form method="dialog" onSubmit={UpdateTask}>
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" 
               onClick={()  =>SetOpenModal("")}>✕</button>
    
                <h3 className="font-bold text-lg mb-2">Edit Task</h3>

                {/* Input field */}
                <input type="text"
                className=' input input-neutral'
                value={EditTask} 
                onChange={(e)=>SetEditTask(e.target.value)}/>

                <br />

                <button className="btn mt-3 bg-gray-600 text-white rounded-md "
                 type='submit'>Enter</button>

            </form>
          </div>
        </dialog>
        {/* Delete icon */}
        <GoTrash size={15}
         className='text-red-700 cursor-pointer'
         onClick={()=>DeleteTask(Todo.id)} />
       </td>
       </tr>
      ))}
         

    </tbody>
  </table>
   
</div>

  )
}

export default TodoList
