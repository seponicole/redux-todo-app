import { createSlice } from "@reduxjs/toolkit";
import { Todo } from "./types";

const initialState: Todo[] = [];

const todosSlice = createSlice({
  name: "todos", //this is used internally for action names
  initialState, // this becomes state.todos in the store (state is the current todos array/list)
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);  // immer is used here to allow "mutating" the syntax ((action.payload) is the new todo item to add)
    },

    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload); // action.payload is the id of the todo to toggle  
      if (todo) {
        todo.completed = !todo.completed;
      }
    },

    deleteTodo: (state, action) => {
      const index = state.findIndex(t => t.id === action.payload); 
      if (index !== -1) {
        state.splice(index, 1);
      }
    }
  },
});  


export const { addTodo, toggleTodo, deleteTodo } = todosSlice.actions; // component can import these 
export default todosSlice.reducer; // the store imports this

// A reducer is a function that determines changes to an 
// application's state. It uses the action it receives to 
// determine this change. In this case, we are using Redux 
// Toolkit's createSlice to simplify the process of creating 
// actions and reducers for managing a list of todos. 
// The todosSlice contains three reducers: addTodo, toggleTodo, 
// and deleteTodo, which handle adding a new todo, toggling the 
// completion status of a todo, and deleting a todo. 
// The slice also exports the action creators and the reducer for 
// use in the Redux store.