import { createSlice, nanoid } from "@reduxjs/toolkit";

import type { PayloadAction } from "@reduxjs/toolkit";
import type { Subject } from "../../types";

import { loggedOut } from "../auth/authSlice";

interface SubjectsState {
  items: Subject[];
}

const initialState: SubjectsState = {
  items: [
    { id: "math", name: "Mathematics" },
    { id: "english", name: "English" },
    { id: "science", name: "Science" },
  ],
};

const subjectsSlice = createSlice({
  name: "subjects",
  initialState,

  reducers: {
    subjectAdded: {
      reducer(state, action: PayloadAction<Subject>) {
        state.items.push(action.payload);
      },

      prepare(name: string) {
        return {
          payload: {
            id: nanoid(),
            name,
          },
        };
      },
    },
  },

  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => initialState);
  },
});

export const { subjectAdded } = subjectsSlice.actions;

export default subjectsSlice.reducer;
