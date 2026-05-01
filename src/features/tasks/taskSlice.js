import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit';
import { fetchTasks } from '../../utils/storage.js';

const defaultTasks = [];

export const loadTasks = createAsyncThunk('tasks/loadTasks', async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(fetchTasks() || defaultTasks);
    }, 600);
  });
});

const initialState = {
  tasks: [],
  search: '',
  filters: {
    assignee: 'all',
    priority: 'all',
  },
  loading: false,
  error: null,
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.tasks.unshift(action.payload);
      },
      prepare(task) {
        return {
          payload: {
            id: nanoid(),
            title: task.title.trim(),
            description: task.description.trim(),
            assignee: task.assignee.trim() || 'Unassigned',
            priority: task.priority,
            status: task.status,
            createdAt: new Date().toISOString(),
            dueDate: task.dueDate || '',
          },
        };
      },
    },
    updateTask(state, action) {
      const index = state.tasks.findIndex((task) => task.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = {
          ...state.tasks[index],
          title: action.payload.title.trim(),
          description: action.payload.description.trim(),
          assignee: action.payload.assignee.trim() || 'Unassigned',
          priority: action.payload.priority,
          status: action.payload.status,
          dueDate: action.payload.dueDate || '',
        };
      }
    },
    moveTask(state, action) {
      const task = state.tasks.find((item) => item.id === action.payload.id);
      if (task) {
        task.status = action.payload.status;
      }
    },
    deleteTask(state, action) {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    setSearch(state, action) {
      state.search = action.payload;
    },
    setFilters(state, action) {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loadTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTasks.fulfilled, (state, action) => {
        state.tasks = action.payload;
        state.loading = false;
      })
      .addCase(loadTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Failed to load tasks.';
      });
  },
});

export const { addTask, updateTask, moveTask, deleteTask, setSearch, setFilters, setError } = taskSlice.actions;
export default taskSlice.reducer;
