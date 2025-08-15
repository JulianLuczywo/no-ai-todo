"use client";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { Note, NotesAction } from "@/types/types";
import { useNotes } from "@/hooks/useNotes";

/**
 * The reducer function for managing the state of notes
 * @param {Note[]} state The current state of notes
 * @param {NotesAction} action The action to be taken on the state
 * @returns {Note[]} The new state of notes
 */

// Use a reducer to manage the state of notes
// (only when there is multiple states otherwise keep it simple with useState)

// function reducer(state: Note[], action: NotesAction) {
//   switch (action.type) {
//     case "ADD":
//       const newNote: Note = {
//         id: state.length > 0 ? Math.max(...state.map((n) => n.id)) + 1 : 1,
//         message: action.payload.message,
//         priority: action.payload.priority,
//         completed: false,
//         createdAt: new Date().toISOString(),
//       };
//       return [...state, newNote];
//     case "DELETE":
//       return state.filter((note) => note.id !== action.payload.id);
//     case "TOGGLE":
//       return state.map((note) =>
//         note.id === action.payload.id
//           ? { ...note, completed: !note.completed }
//           : note
//       );
//     case "EDIT":
//       return state.map((note) =>
//         note.id === action.payload.id ? { ...note, ...action.payload } : note
//       );
//     case "BULK_IMPORT":
//       return [...state, ...action.payload.notes];
//     default:
//       return state;
//   }
// }

// TODO: Fix hydration issue SSR

export default function Main() {
  const notesHooks = useNotes();

  return (
    <div className="flex flex-col items-center h-screen">
      <TaskForm notesHooks={notesHooks} />
      <TaskList notesHook={notesHooks} />
    </div>
  );
}
