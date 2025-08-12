"use client";

import { useState } from "react";
import { Trash2, SquarePen } from "lucide-react";
import { toast } from "sonner";
import { ModeToggle } from "@/components/theme-button";
import { Checkbox } from "@/components/ui/checkbox";

type Note = {
  id: number;
  message: string;
  priority: string;
  completed: boolean;
};

type Priority = "low" | "medium" | "high";

const priorityClasses: Record<Priority, string> = {
  low: "bg-green-100 text-green-800 border-green-300",
  medium: "bg-amber-100 text-amber-800 border-amber-300",
  high: "bg-red-100 text-red-800 border-red-300",
};

export default function Main() {
  const [note, setNote] = useState<Note[]>([]);
  const [message, setMessage] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("low");
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");

  const handleAddNote = () => {
    const newNote: Note = {
      id: note.length + 1,
      message,
      priority,
      completed: false,
    };

    if (message.trim().length > 0) {
      toast.success("Task Added!");
      setNote([...note, newNote]);
      setMessage("");
      setPriority("low");
    } else {
      toast.error("Please add task!");
      return false;
    }
  };

  const deleteNote = (id: number) => {
    setNote(note.filter((note) => note.id !== id));
    toast.success("Task Deleted");
  };

  const toggleCompleted = (id: number) => {
    const updatedNotes = note.map((n) => {
      if (n.id === id) {
        return { ...n, completed: !n.completed };
      } else {
        return n;
      }
    });
    setNote(updatedNotes);
  };

  const editTask = (id: number) => {
    const noteToEdit = note.find((n) => n.id === id);
    if (noteToEdit) {
      setEditId(id);
      setEditText(noteToEdit.message);
    }
  };

  const handleSaveEdit = (id: number) => {
    const updatedNotes = note.map((n) => {
      if (n.id === id) {
        return { ...n, message: editText };
      } else {
        return n;
      }
    });
    setNote(updatedNotes);
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="flex flex-col items-center h-screen">
      <div className="flex flex-col items-center justify-center mt-20">
        <div className="flex flex-row items-center justify-center gap-4">
          <h1 className="text-4xl font-bold">To Do List</h1>
          <ModeToggle />
        </div>
        <div className="flex flex-col items-center justify-center gap-4 mt-10">
          <div className="flex flex-row gap-4 items-center justify-center">
            <label htmlFor="taskLabel">Add your task here</label>
            <input
              type="text"
              value={message}
              className="border rounded-lg p-2"
              placeholder="Add a new task"
              onChange={(e) => {
                setMessage(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-row items-center justify-center gap-4">
            <label htmlFor="priorityLabel">Select the priority of task</label>
            <select
              name=""
              id=""
              className="border rounded-lg p-4"
              onChange={(e) => {
                setPriority(e.target.value as "low" | "medium" | "high");
              }}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <button
            type="submit"
            onClick={handleAddNote}
            disabled={!message.trim().length}
            aria-disabled
            className="border bg-blue-400 hover:bg-blue-600 p-2 rounded-lg text-white w-60 cursor-pointer transition ease-in 0.1s"
          >
            Add
          </button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-4 mt-10 w-full">
        <h1 className="text-2xl font-bold">My Tasks</h1>
        {note.map((note) => {
          return (
            <div
              key={note.id}
              className="flex flex-row items-center justify-between border rounded-lg p-2 w-1/2"
            >
              {editId === note.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={() => handleSaveEdit(note.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSaveEdit(note.id);
                    }
                    if (e.key === "Escape") {
                      setEditId(null);
                      setEditText("");
                    }
                  }}
                  className="border rounded p-1 w-full"
                  autoFocus
                />
              ) : (
                <div className="flex flex-row items-center justify-center gap-2">
                  <Checkbox
                    checked={note.completed}
                    onCheckedChange={() => toggleCompleted(note.id)}
                  ></Checkbox>
                  <div
                    className={`text-md p-2 ${
                      note.completed ? "line-through" : ""
                    }`}
                  >
                    {note.message}
                  </div>
                </div>
              )}
              <div className="flex flex-row items-center justify-center gap-2">
                <div
                  className={`${
                    priorityClasses[note.priority as Priority]
                  } text-md font-bold p-2 rounded-lg`}
                >
                  {note.priority}
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    className="bg-blue-200 border-blue-300 rounded-lg p-2 text-black hover:bg-blue-600 hover:text-white transition ease-in-out 0.2s cursor-pointer"
                    onClick={() => editTask(note.id)}
                  >
                    <SquarePen size={18} />
                  </button>
                  <button
                    className="bg-red-100 border-red-300 rounded-lg p-2 text-red-800 hover:bg-red-800 hover:text-red-300 transition ease-in-out 0.2s cursor-pointer"
                    onClick={() => deleteNote(note.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
