"use client";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { Note, NotesAction } from "@/types/types";
import { useReducer } from "react";

/**
 * The reducer function for managing the state of notes
 * @param {Note[]} state The current state of notes
 * @param {NotesAction} action The action to be taken on the state
 * @returns {Note[]} The new state of notes
 */
function reducer(state: Note[], action: NotesAction) {
  switch (action.type) {
    case "ADD":
      // create new note (set up)
      const newNote: Note = {
        id: state.length > 0 ? Math.max(...state.map((n) => n.id)) + 1 : 1,
        message: action.payload.message,
        priority: action.payload.priority,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      // spread operator to create a new array
      return [...state, newNote];
    case "DELETE":
      return state.filter((note) => note.id !== action.payload.id);
    case "TOGGLE":
      return state.map((note) =>
        note.id === action.payload.id
          ? { ...note, completed: !note.completed }
          : note
      );
    case "EDIT":
      return state.map((note) =>
        note.id === action.payload.id ? { ...note, ...action.payload } : note
      );
    case "BULK_IMPORT":
      return [...state, ...action.payload.notes];
    default:
      return state;
  }
}

export default function Main() {
  const [notes, dispatch] = useReducer(reducer, []);

  return (
    <div className="flex flex-col items-center h-screen">
      <TaskForm notes={notes} dispatch={dispatch} />
      <TaskList notes={notes} dispatch={dispatch} />
    </div>
  );
}
