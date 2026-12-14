import { createSlice } from "@reduxjs/toolkit";

import type { Theme, UIState } from "../../types";

const savedTheme = localStorage.getItem("twiga-theme");

const initialState: UIState = {
  theme: savedTheme === "dark" ? "dark" : "light",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,

  reducers: {
    themeToggled(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

export const { themeToggled } = uiSlice.actions;

export default uiSlice.reducer;
