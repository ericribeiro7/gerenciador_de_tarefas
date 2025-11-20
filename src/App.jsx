import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Task from "./components/Task";

function App() {
  const  [tasks, settasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );
     

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

//useEffect( () => {;
//  const  fetchData = async () => {
 //   const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10",
//    { method: "GET" }
 //   );
//    const data = await response.json();
//    settasks(data);
//    };
 //   fetchData();
//}, []);

function onTaskClick(taskid) {
  const newTasks = tasks.map((task) => {
    if (task.id === taskid) {
      return { ...task, iscompleted: !task.iscompleted };
    }
    return task;
  });
  settasks(newTasks);
}


function onDeleteTaskClick(taskid){
  const newTasks = tasks.filter((task) => task.id !== taskid);
  settasks(newTasks);
} 

function onAddTaskSubmit (title, description) {
  const newTask = {
    id: tasks.length + 1,
    title: title,
    description: description,
    iscompleted: false
  };
  settasks([...tasks, newTask]);
}



  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-base text-slate-100 font-regular text-center">Gerenciador de Tarefas</h1>
     <AddTask onAddTaskSubmit={onAddTaskSubmit}/> 
     <Task tasks={tasks} onTaskClick={onTaskClick} onDeleteTaskClick={onDeleteTaskClick}/>
      </div>
    </div>
  );
}
export default App;