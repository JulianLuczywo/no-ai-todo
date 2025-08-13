"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { ModeToggle } from "./theme-button";
import { Note, Priority } from "@/types/types";
import { toast } from "sonner";

/**
 * TaskForm component
 * @param notes - array of notes
 * @param setNotes - function to update notes
 * @returns TaskForm component
 * @example
 * <TaskForm notes={notes} setNotes={setNotes} />
 */

type TaskFormProps = {
  notes: Note[];
  setNotes: (notes: Note[]) => void;
};

export default function TaskForm({ notes, setNotes }: TaskFormProps) {
  const [nextId, setNextId] = useState<number>(1);
  const [message, setMessage] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("low");
  const [createdAt, setCreatedAt] = useState<string>();

  const handleAddNote = () => {
    const newNote: Note = {
      id: nextId,
      message,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    if (message.trim().length > 0) {
      toast.success("Task Added!");
      setNotes([...notes, newNote]);
      localStorage.setItem("notes", JSON.stringify([...notes, newNote]));
      setNextId(nextId + 1);
      setMessage("");
      setPriority("low");
      setCreatedAt(new Date().toISOString());
    } else {
      toast.error("Please add task!");
      return false;
    }
  };

  return (
    <div>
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
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddNote();
                } else if (e.key === "Escape") {
                  setMessage("");
                }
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

          <Button
            type="submit"
            onClick={handleAddNote}
            disabled={!message.trim().length}
            aria-disabled
            className="border bg-blue-400 hover:bg-blue-600 p-2 rounded-lg text-white w-60 cursor-pointer transition ease-in 0.1s"
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
