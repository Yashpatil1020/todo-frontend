import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Todo from "./components/Todo";

const App = () => {
  const [task, setTask] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [allTodos, setAllToDos]=useState<any[]>([]);
  const data = {
    todoName: task,
  };
  const createToDoHandler = async () => {
    const toastId = toast.loading("Task added");
    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:5000/api/v1/create-todo",
        data,
      );
      if (!response.data?.success) {
        throw new Error("Error Occured during Creating");
      }
      setTask("");
      setLoading(false);
      toast.dismiss(toastId);
      toast.success(response.data?.message);
      getToDoHandler();
    } catch (error) {
      console.log(error);
      setLoading(false);
      toast.dismiss(toastId);
      toast.error("Something Went Wrong");
    }
  };
const getToDoHandler = async () => {
    const toastId = toast.loading("Loading tasks");
    try {
      const response = await axios.get(
        "http://localhost:5000/api/v1/get-alltodo"
      );
      if (!response.data?.success) {
        throw new Error("Error Occured during Creating");
      }
      setAllToDos(response.data?.data);
      toast.dismiss(toastId);
    } catch (error) {
      console.log(error);
      toast.dismiss(toastId);
      toast.error("Something Went Wrong");
    }
  };
  useEffect(()=>{
    getToDoHandler()
  },[]);
  console.log(allTodos);
  

  return (
    <>
      <div className="bg-gray-800 h-screen w-screen flex flex-col items-center">
        <div className="text-white">
          <h1 className="border px-2 py-2 rounded-md mt-2 font-semibold text-2xl w-fit">
            Todo-App
          </h1>
        </div>
        <div className="w-[60%] border text-white mt-3 px-3 py-2 rounded-md">
          <div className="w-full flex justify-between gap-3">
            <input
              type="text"
              placeholder="Enter your Task"
              className="w-full border outline-none px-2 py-2 rounded-md text-xl"
              value={task}
              onChange={(e) => {
                setTask(e.target.value);
              }}
            />
            <button
              className="bg-yellow-400 rounded-md px-3 py-1 text-black cursor-pointer"
              onClick={createToDoHandler}
              disabled={loading}
            >
              Add
            </button>
          </div>
          {
            allTodos.map((todo,index)=>{
              return <div key={index}><Todo data={{
                todoName:todo.todoName,
                todoId:todo._id,
                getToDoHandler:getToDoHandler
              }}/></div>
            })
          }
        </div>
      </div>
    </>
  );
};

export default App;