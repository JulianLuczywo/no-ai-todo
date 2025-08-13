"use client";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { Note } from "@/types/types";
import { useState } from "react";

export default function Main() {
  const [notes, setNotes] = useState<Note[]>([]);

  return (
    <div className="flex flex-col items-center h-screen">
      <TaskForm notes={notes} setNotes={setNotes} />
      <TaskList notes={notes} setNotes={setNotes} />
    </div>
  );
}
