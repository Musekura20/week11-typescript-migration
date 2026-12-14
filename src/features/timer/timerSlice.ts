import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { TimerState, TimerStoppedPayload } from "../../types";

interface TimerStartedPayload {
  startedAt: number;
  subjectId: string;
}

interface TimerStartedInput {
  startedAt?: number;
  subjectId: string;
}

interface TimerStoppedInput {
  startedAt: number;
  subjectId: string;
}

const initialState: TimerState = {
  running: false,
  startedAt: null,
  subjectId: null,
};

const timerSlice = createSlice({
  name: "timer",
  initialState,

  reducers: {
    timerStarted: {
      reducer(state, action: PayloadAction<TimerStartedPayload>) {
        state.running = true;
        state.startedAt = action.payload.startedAt;
        state.subjectId = action.payload.subjectId;
      },

      prepare(subjectId: string) {
        const payload: TimerStartedPayload = {
          startedAt: Date.now(),
          subjectId,
        };

        return { payload };
      },
    },

    timerStopped: {
      reducer(state, _action: PayloadAction<TimerStoppedPayload>) {
        state.running = false;
        state.startedAt = null;
        state.subjectId = null;
      },

      prepare({ startedAt, subjectId }: TimerStoppedInput) {
        const stoppedAt = Date.now();

        const payload: TimerStoppedPayload = {
          id: crypto.randomUUID(),
          startedAt,
          stoppedAt,
          subjectId,
          durationSeconds: Math.max(
            0,
            Math.floor((stoppedAt - startedAt) / 1000)
          ),
        };

        return { payload };
      },
    },
  },
});

export const { timerStarted, timerStopped } = timerSlice.actions;

export default timerSlice.reducer;
