import { combineReducers, configureStore } from "@reduxjs/toolkit";

import uiReducer from "../features/ui/uiSlice";
import tasksReducer from "../features/tasks/tasksSlice";
import subjectsReducer from "../features/subjects/subjectsSlice";
import timerReducer from "../features/timer/timerSlice";
import sessionsReducer from "../features/sessions/sessionsSlice";
import authReducer from "../features/auth/authSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  ui: uiReducer,
  tasks: tasksReducer,
  subjects: subjectsReducer,
  timer: timerReducer,
  sessions: sessionsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

function loadSavedData(): Partial<RootState> | undefined {
  try {
    const savedData = localStorage.getItem("twiga-data");

    if (savedData) {
      const parsedData: unknown = JSON.parse(savedData);

      // The saved state will receive runtime validation in a later milestone.
      return parsedData as Partial<RootState>;
    }
  } catch (error) {
    console.error("Could not load saved data:", error);
  }

  return undefined;
}

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadSavedData(),
});

export type AppDispatch = typeof store.dispatch;

// Save important data whenever Redux state changes.
store.subscribe(() => {
  const state = store.getState();

  const dataToSave = {
    tasks: state.tasks,
    subjects: state.subjects,
    sessions: state.sessions,
  };

  localStorage.setItem("twiga-data", JSON.stringify(dataToSave));
});
