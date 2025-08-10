"use client";

import { useState } from "react";

type Note = {
  id: number;
  message: string;
  priority: string;
};

export default function Main() {
  const [note, setNote] = useState<Note[]>([]);
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("low");

  const handleAddNote = () => {
    const newNote: Note = {
      id: note.length + 1,
      message,
      priority,
    };
    setNote([...note, newNote]);
    setMessage("");
    setPriority("low");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">To Do List</h1>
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
          className="border bg-blue-400 p-2 rounded-lg text-white w-20"
        >
          Add
        </button>
      </div>
      <div className="flex flex-col items-center justify-center gap-4 mt-10 w-1/2">
        <h1 className="text-2xl font-bold">My Tasks</h1>
        {note.map((note) => {
          return (
            <div
              key={note.id}
              className="flex flex-row items-center justify-between border rounded-lg p-2 w-1/2"
            >
              <div>{note.message}</div>
              <div>{note.priority}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
