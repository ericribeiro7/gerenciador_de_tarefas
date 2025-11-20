import { useSearchParams, useNavigate } from "react-router-dom"
import { ChevronLeftIcon } from "lucide-react";

function Taskpage() { 
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const title = searchParams.get("title");
    const description = searchParams.get("description");

    return (
    <div className="h-screen w-screen bg-slate-500 p-6 flex justify-center">
        <div className="w-[500px] space-y-6">

            {/* Cabeçalho */}
            <div className="flex items-center justify-between">
                <button 
                    className="p-2"
                    onClick={() => navigate(-1)}
                >
                    <ChevronLeftIcon className="text-white" />
                </button>

                <h1 className="text-2xl text-slate-100 font-bold flex-1 text-center mr-10">
                    Detalhes da Tarefa
                </h1>
            </div>

            {/* Card */}
            <div className="bg-slate-400 p-4 rounded-md">
                <h1 className="text-xl text-white font-bold">{title}</h1>
                <h1 className="text-slate-700">{description}</h1>
            </div> 

        </div>
    </div>
    );
}

export default Taskpage;
