import { useState } from "react";  //local component state
import { useDispatch } from "react-redux";  // send actions to the store
import { addTodo } from "./todosSlice"; // action creator to add a new todo item
import { Todo } from "./types"
import Input from "../../components/ReusableInput";
import { useAppDispatch } from "../../app/hooks"

export default function TodoInput() {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const dispatch = useAppDispatch();

  const handleAdd = () => {
    if (!title) return;
    dispatch(
      addTodo({
        id: Date.now(),
        title,
        dueDate,
        completed: false,
      })
    );
    setTitle("");
    setDueDate("");
  };

  return (
       <div>
        <Input label="Task" value={title} onChange={e => setTitle(e.target.value)} />
        <Input label="Due Date" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        <button onClick={handleAdd}>Add Task</button>
      </div>  );
}


// export default function TodoInput() {
//   const [title, setTitle] = useState({
//     title: "",
//   });
//   const [dueDate, setDueDate] = useState({
//     dueDate: "",
//   });

//   const dispatch = useDispatch();

//   const handleAdd = () => {
//     if (!title) return;

//     dispatch(
//       addTodo({
//         id: Date.now(),
//         title,
//         dueDate,
//         completed: false,
//       })
//     );

//     setTitle("");
//     setDueDate("");
//   };

//   return (
//     <div>
//       <input
//         placeholder="Task name"
//         value={title}
//         onChange={e => setTitle(e.target.value)}
//       />

//       <input
//         type="date"
//         value={dueDate}
//         onChange={e => setDueDate(e.target.value)}
//       />

//       <button onClick={handleAdd}>Add</button>
//     </div>
//   );
// }
