"use client";

import { Note, Priority } from "@/types/types";
import { useLocalStorage } from "./useLocalStorage";

export type NotesHook = {
  notes: Note[];
  addNote: (message: string, priority: Priority) => void;
  deleteNote: (id: number) => void;
  toggleNote: (id: number) => void;
  editNote: (id: number, message: string) => void;
  setNotes: (notes: Note[]) => void;
};

export function useNotes(): NotesHook {
  const { storedValue, setValue } = useLocalStorage<Note[]>("notes", []);

  const addNote = (message: string, priority: Priority) => {
    const newNote: Note = {
      id:
        storedValue.length > 0
          ? Math.max(...storedValue.map((note: Note) => note.id)) + 1
          : 1,
      message,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setValue([...storedValue, newNote]);
  };

  const deleteNote = (id: number) => {
    setValue(storedValue.filter((note: Note) => note.id !== id));
  };

  const toggleNote = (id: number) => {
    setValue(
      storedValue.map((note: Note) =>
        note.id === id ? { ...note, completed: !note.completed } : note
      )
    );
  };

  const editNote = (id: number, message: string) => {
    setValue(
      storedValue.map((note: Note) =>
        note.id === id ? { ...note, message } : note
      )
    );
  };

  const setNotes = (notes: Note[]) => {
    setValue(notes);
  };

  return {
    notes: storedValue,
    addNote,
    deleteNote,
    toggleNote,
    editNote,
    setNotes,
  };
}
