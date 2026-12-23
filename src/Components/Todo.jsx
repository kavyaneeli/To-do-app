import React, {useState} from "react";

function Todo(){
    const [tasks , settasks]= useState([
        {
        id: 1,
        text: "Complete assignment 5",
        completed:false
        } 
    ]);
      
    const [newTask, setnewTask]= useState("");
     const handleChange =(event)=>{
        setnewTask(event.target.value);
     };
const handleAdd= ()=>{
    if(newTask.trim()===""){
        return;
    }
    const task={
        id : Date.now(),
        text :newTask,
        completed: false,
    };
    settasks([...tasks, task]);
    setnewTask("");
};
const handleCheck=(id) =>{
const updatedTasks = tasks.map((task)=>
 task.id ===id? {...task,completed: !task.completed} :task
);
settasks(updatedTasks);
};

const handleDelete=(id)=>{
const updatedTasks = tasks.filter(
    (task)=>task.id !==id
);
settasks(updatedTasks);
};
return (
    <div className ="todo-container">
        <h1>To do list</h1>
        <div className= "input-section">
            <input 
            type ="text"
            placeholder="Enter your task"
            value ={newTask}
            onChange={handleChange}
            />
            <button onClick ={handleAdd}>Add Task</button>
            </div>
            <ul> 
             {tasks.map((task)=>(
                <li key={task.id}>
                    <input 
                    type="checkbox"
                    checked ={task.completed}
                    onChange ={()=>
                        handleCheck(task.id)}/>
<span className ={task.completed ? "checked": ""}>{task.text}</span>

   <button onClick ={()=> handleDelete(task.id)}>
Delete</button>
</li>
           
            )) } 
             </ul> 
            </div>
);
} 
export default Todo;
















