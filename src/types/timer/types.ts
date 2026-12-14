export interface TimerState {
  running: boolean;
  startedAt: number | null;
  subjectId: string | null;
}

export interface TimerStoppedPayload {
  id: string;
  startedAt: number;
  stoppedAt: number;
  subjectId: string;
  durationSeconds: number;
}