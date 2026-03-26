'use client';
import { useState } from "react";
import Image from "next/image";
import AddTask from "./components/AddTask";
import TodoList from "./components/TodoList";
import { v4 as uuidv4 } from 'uuid';
import Todoend from "./components/Todoend";
import { Analytics } from "@vercel/analytics/next";

export default function Home() {
  const[Todos,SetTodos]=useState([]);

  const AddTodo=(Todo)=>{
    const NewTodo={
      id:uuidv4(),
      text:Todo,
      completed:false  
    }
    SetTodos((prev)=>[...prev,NewTodo]); //this updates the array called Todos
    // console.log(Todos);
  }
  return (
    <main className="relative max-w-2xl mx-auto items-center ">
      <div className="mt-4 bg-gray-600 flex flex-col gap-4 space-y-4 rounded-md">
        <h1 className="text-2xl text-center mt-2 font-bold">
          Todo App
        </h1>
        {/* Input tag */}
        <AddTask AddTodo={AddTodo} SetTodos={SetTodos}/>
      </div>
      {/* todo table */}
      <div className="">
      <TodoList Todos={Todos} SetTodos={SetTodos}/>
      </div>
      <div className=" fixed inset-x-0 max-w-2xl mx-auto bottom-0 ">
      <Todoend/>
      </div>
      
      
      
    </main>
  );
}
