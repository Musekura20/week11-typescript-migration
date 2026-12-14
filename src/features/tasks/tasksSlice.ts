
import { createSlice, nanoid } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { Task, TaskInput } from "../../types";
import { loggedOut } from "../auth/authSlice";

interface TasksState {
  items: Task[];
}

const initialState: TasksState = {
  items: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,

  reducers: {
    taskAdded: {
      reducer(state, action: PayloadAction<Task>) {
        state.items.push(action.payload);
      },

      prepare({ title, subjectId, dueDate }: TaskInput) {
        return {
          payload: {
            id: nanoid(),
            title,
            subjectId,
            dueDate,
            done: false,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },

    taskToggled(state, action: PayloadAction<string>) {
      const task = state.items.find(
        (task) => task.id === action.payload
      );

      if (task) {
        task.done = !task.done;
      }
    },

    taskDeleted(state, action: PayloadAction<string>) {
      state.items = state.items.filter(
        (task) => task.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => initialState);
  },
});

export const {
  taskAdded,
  taskToggled,
  taskDeleted,
} = tasksSlice.actions;

export default tasksSlice.reducer;
