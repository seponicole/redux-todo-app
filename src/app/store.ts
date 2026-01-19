import { configureStore } from '@reduxjs/toolkit'
import todosReducer from '../features/todos/todosSlice'

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


// this sets up a redux store (where the app's state is managed)
// a piece of state (a slice) that manages a list of to do items
// with actions to add, remove, and toggle the completion status of each to do item
// it is controlled by a reducer defined in 'todosSlice.js',
// which is todosReducer.