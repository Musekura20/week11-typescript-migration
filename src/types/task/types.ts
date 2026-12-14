export interface Task {
  id: string;
  title: string;
  subjectId: string;
  dueDate: string;
  done: boolean;
  createdAt: string;
}

export type TaskInput = Omit<Task, "id" | "done" | "createdAt">;

export type TaskUpdate = Partial<
  Pick<Task, "title" | "subjectId" | "dueDate" | "done">
>;

export type TaskSummary = Pick<Task, "id" | "title" | "done">;