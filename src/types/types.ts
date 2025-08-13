export type Note = {
  id: number;
  message: string;
  priority: string;
  completed: boolean;
  createdAt: string;
};

export type Priority = "low" | "medium" | "high";
