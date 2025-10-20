
import React from 'react'
import AddTask from './AddTask'
import { GoTrash } from "react-icons/go";

const TodoList = ({Todos, SetTodos}) => {

  // togglebutton for finished task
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
       <td className='text-red-700 cursor-pointer pl-6'onClick={()=>DeleteTask(Todo.id)}><GoTrash size={15} /></td>
       </tr>
      ))}
      
    </tbody>
  </table>
</div>

  )
}

export default TodoList