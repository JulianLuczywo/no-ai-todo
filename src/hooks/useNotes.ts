"use client";

import { Note, Priority } from "@/types/types";
import { useLocalStorage } from "./useLocalStorage";
import { error } from "console";

export type NotesHook = {
  notes: Note[];
  // loading: boolean;
  // error: string | null;

  addNote: (message: string, priority: Priority) => Promise<void>;
  deleteNote: (id: number) => Promise<void>;
  toggleNote: (id: number) => Promise<void>;
  editNote: (id: number, message: string) => Promise<void>;
  setNotes: (notes: Note[]) => void;

  refetch: () => Promise<void>;
  clearError: () => void;
};

export function useNotes(): NotesHook {
  const { storedValue, setValue } = useLocalStorage<Note[]>("notes", []);

  const addNote = async (message: string, priority: Priority) => {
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

  const deleteNote = async (id: number) => {
    setValue(storedValue.filter((note: Note) => note.id !== id));
  };

  const toggleNote = async (id: number) => {
    setValue(
      storedValue.map((note: Note) =>
        note.id === id ? { ...note, completed: !note.completed } : note
      )
    );
  };

  const editNote = async (id: number, message: string) => {
    setValue(
      storedValue.map((note: Note) =>
        note.id === id ? { ...note, message } : note
      )
    );
  };

  const setNotes = async (notes: Note[]) => {
    setValue(notes);
  };

  const refetch = async () => {
    setValue(storedValue);
  };

  const clearError = async () => {
    error(null);
  };

  return {
    notes: storedValue,
    addNote,
    deleteNote,
    toggleNote,
    editNote,
    setNotes,
    refetch,
    clearError,
  };
}
