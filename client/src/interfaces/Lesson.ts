export interface Lesson {
  id: number;
  subject_id: number;
  lesson_name: string;
  time: number;
  status: "complete" | "incomplete";
  created_at: string;
}
