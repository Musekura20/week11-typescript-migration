export interface Subject {
  id: string;
  name: string;
}

export interface SubjectStudyMinutes extends Subject {
  minutes: number;
}

export type SubjectLookup = Record<string, Subject>;