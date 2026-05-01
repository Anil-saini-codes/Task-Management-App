import { configureStore } from '@reduxjs/toolkit';
import taskReducer from '../features/tasks/taskSlice.js';
import { saveTasks } from '../utils/storage.js';

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
});

let previousTasks = store.getState().tasks.tasks;
store.subscribe(() => {
  const currentTasks = store.getState().tasks.tasks;
  if (previousTasks !== currentTasks) {
    previousTasks = currentTasks;
    saveTasks(currentTasks);
  }
});
