export type Note = {
  id: number;
  message: string;
  priority: string;
  completed: boolean;
  createdAt: string;
};

export type Priority = "low" | "medium" | "high";

export type NotesAction =
  | {
      type: "ADD";
      payload: { message: string; priority: Priority };
    }
  | { type: "DELETE"; payload: { id: number } }
  | { type: "TOGGLE"; payload: { id: number } }
  | {
      type: "EDIT";
      payload: { id: number; message: string };
    }
  | { type: "BULK_IMPORT"; payload: { notes: Note[] } };

export type State = {
  notes: Note[];
  dispatch: React.Dispatch<NotesAction>;
};
