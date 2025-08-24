"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { ModeToggle } from "./theme-button";
import { Priority } from "@/types/types";
import { toast } from "sonner";
import { NotesHook } from "@/hooks/useNotes";

/**
 * TaskForm component
 * @param notesHooks - object containing notes and dispatch function
 * @returns TaskForm component
 * @example
 * <TaskForm notesHooks={notesHooks} />
 */

type TaskFormProps = {
  notesHooks: NotesHook;
};

export default function TaskForm({ notesHooks }: TaskFormProps) {
  const [message, setMessage] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("low");
  const [loading, setLoading] = useState<boolean>(false);

  const handleAddNote = () => {
    if (message.trim().length > 0) {
      toast.success("Task Added!");
      setLoading(true);
      notesHooks.addNote(message, priority);
      setMessage("");
      setPriority("low");
      setLoading(false);
    } else {
      toast.error("Please add task!");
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
            onClick={() => {
              notesHooks.addNote(message, priority);
              setLoading(true);
            }}
            disabled={!message.trim().length}
            aria-disabled
            className="border bg-blue-400 hover:bg-blue-600 p-2 rounded-lg text-white w-60 cursor-pointer transition ease-in 0.1s"
          >
            {loading ? "Adding..." : "Add"}
          </Button>
        </div>
      </div>
    </div>
  );
}
