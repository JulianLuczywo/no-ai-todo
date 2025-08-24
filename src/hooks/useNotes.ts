"use client";

import { Note, Priority } from "@/types/types";
import { toast } from "sonner";
import { useState, useEffect } from "react";

export type NotesHook = {
  notes: Note[];

  addNote: (message: string, priority: Priority) => Promise<void>;
  deleteNote: (id: number) => Promise<void>;
  toggleNote: (id: number) => Promise<void>;
  editNote: (id: number, message: string) => Promise<void>;
  setNotes: (notes: Note[]) => void;

  refetch: () => Promise<void>;
  clearError: () => void;
  setLoading: (loading: boolean) => void;
};

export function useNotes(): NotesHook {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/todos");
      const data = await response.json();
      setNotes(data.todos);
      setError(null);
    } catch (error) {
      setError(error as string);
      toast.error("Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  };

  const addNote = async (message: string, priority: Priority) => {
    setLoading(true);
    try {
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message, priority }),
      });

      if (!response.ok) throw new Error("Failed to add todo");

      const newNote = await response.json();
      setNotes((prev) => [...prev, newNote]);
      setError(null);
    } catch (error) {
      setError(error as string);
      toast.error("Failed to add todo");
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id: number) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete todo");

      setNotes((prev) => prev.filter((note) => note.id !== id));
      setError(null);
    } catch (error) {
      setError(error as string);
      toast.error("Failed to delete todo");
    }
  };

  const toggleNote = async (id: number) => {
    const currentNote = notes.find((note) => note.id === id);
    if (!currentNote) return;

    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          completed: !currentNote.completed,
        }),
      });

      if (!response.ok) throw new Error("Failed to update todo");

      const updatedNote = await response.json();
      setNotes((prev) =>
        prev.map((note) => (note.id === id ? updatedNote : note))
      );
      setError(null);
    } catch (error) {
      setError(error as string);
      toast.error("Failed to update todo");
    }
  };

  const editNote = async (id: number, message: string) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      if (!response.ok) throw new Error("Failed to update todo");

      const updatedNote = await response.json();
      setNotes((prev) =>
        prev.map((note) => (note.id === id ? updatedNote : note))
      );
      setError(null);
    } catch (error) {
      setError(error as string);
      toast.error("Failed to update todo");
    }
  };

  const refetch = async () => {
    fetchTodos();
  };

  const clearError = async () => {
    toast.error(null);
  };

  return {
    notes,
    addNote,
    deleteNote,
    toggleNote,
    editNote,
    setNotes,
    refetch,
    clearError,
    setLoading,
  };
}
