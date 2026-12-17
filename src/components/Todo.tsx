import axios from "axios";
import toast from "react-hot-toast";


const Todo = ({data}:{data:{todoName:string, todoId:string, getToDoHandler:Function}}) => {
    const deleteToDoHandler = async (todoId:string) => {
    const toastId = toast.loading("Task added");
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/v1/delete-todo/${todoId}`,

      );
      if (!response.data?.success) {
        throw new Error("Error Occured during deleting");
      }
      toast.dismiss(toastId);
      toast.success(response.data?.message);
      data.getToDoHandler();
    } catch (error) {
      console.log(error);
      toast.dismiss(toastId);
      toast.error("Something Went Wrong");
    }
  };

  return (

    <div className="flex items-center justify-between border rounded-md px-2 py-1 mt-2">
       <p>
        {
            data.todoName
        }
       </p>
       <button onClick={()=>{
        deleteToDoHandler(data.todoId);
       }} className="bg-red-600 rounded-md px-3 py-1 text-black cursor-pointer">Delete</button>
    </div>
  )
}

export default Todo