import { ChevronRightIcon, DeleteIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Task ({tasks, onTaskClick, onDeleteTaskClick}) {
    const navigate = useNavigate();

    function onSeeDetailsClick(task) {
        navigate(`/task?title=${task.title}&description=${task.description}`);
    }

    return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
        {tasks.map((task) => (
            <li key={task.id} className="flex gap-2"> 
            <button onClick={() => onTaskClick(task.id)}
            className={`flex-1 text-left ${task.iscompleted ? "line-through text-slate-400" : ""}`}>
                {task.title}
                </button>
            <button 
            onClick={() => onSeeDetailsClick(task)}
            >
                <ChevronRightIcon />
            </button>
            <button onClick={() => onDeleteTaskClick(task.id)}>
                <TrashIcon />
            </button>
            </li>
            ))}
        </ul>
        );
}

export default Task