export interface StudySession {
  id: string;
  startedAt: number;
  stoppedAt: number;
  subjectId: string;
  durationSeconds: number;
}

export interface SessionsState {
  items: StudySession[];
}

export type SessionSummary = Pick<
  StudySession,
  "id" | "subjectId" | "durationSeconds"
>;