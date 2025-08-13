"use client";

import { useState, useMemo } from "react";
import { Trash2, SquarePen } from "lucide-react";
import { toast } from "sonner";
import { ModeToggle } from "@/components/theme-button";
import { Checkbox } from "@/components/ui/checkbox";
import { Note, Priority } from "@/types/types";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const priorityClasses: Record<Priority, string> = {
  low: "bg-green-100 text-green-800 border-green-300",
  medium: "bg-amber-100 text-amber-800 border-amber-300",
  high: "bg-red-100 text-red-800 border-red-300",
};

export default function Main() {
  const [note, setNote] = useState<Note[]>([]);
  const [message, setMessage] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("low");
  const [createdAt, setCreatedAt] = useState<string>();

  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<string>("latest");

  const handleAddNote = () => {
    const newNote: Note = {
      id: note.length + 1,
      message,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    if (message.trim().length > 0) {
      toast.success("Task Added!");
      setNote([...note, newNote]);
      setMessage("");
      setPriority("low");
      setCreatedAt(new Date().toISOString());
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

  const visibleNotes: Note[] = useMemo(() => {
    // using useMemo() gotta return value
    return note
      .filter((n) => n.message.toLowerCase().includes(searchTerm.toLowerCase()))
      .filter((n) => filterPriority === "all" || n.priority === filterPriority)
      .sort((a, b) => {
        if (sortOrder === "latest") {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        } else {
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
        }
      });
  }, [note, searchTerm, filterPriority, sortOrder]);

  function formatDate(dateValue: string | Date) {
    const d = new Date(dateValue);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  }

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
      <div className="flex flex-col items-center justify-center bg-gray-50/10 border rounded-lg gap-4 mt-10 w-[1750px] py-20">
        <h1 className="text-3xl font-bold">My Tasks</h1>
        <div className="w-1/2 bg-gray-50/10 border rounded-lg p-4">
          <h2 className="text-2xl items-start justify-center">Filters</h2>
          <div className="flex flex-col gap-2 mt-2">
            <label htmlFor="searchLabel">Search For A Task</label>
            <input
              type="text"
              placeholder="Search Here"
              className="border rounded-lg p-2 max-w-xs"
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
            />
            <div className="flex flex-row gap-4 items-start">
              <div className="space-y-2">
                <label htmlFor="priorityFilterLabel">Priority Filter</label>
                <Select
                  value={filterPriority}
                  onValueChange={setFilterPriority}
                >
                  <SelectTrigger id="priorityFilter" className="h-10 min-h-10">
                    <SelectValue placeholder="Priority Filter" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                    <SelectItem value="mid">Medium Priority</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label htmlFor="sortOrderFilterLabel">Sort Order</label>
                <Select value={sortOrder} onValueChange={setSortOrder}>
                  <SelectTrigger id="sortOrderFilter" className="h-10 min-h-10">
                    <SelectValue placeholder="Sort Order" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="latest">Latest</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
        {visibleNotes.map((note) => {
          return (
            <div
              key={note.id}
              className="flex flex-row items-center justify-between border rounded-lg p-2 w-1/2"
            >
              <div className="flex flex-col">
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
              </div>
              <div className="flex flex-row items-center justify-center gap-2">
                <div
                  className={`${
                    priorityClasses[note.priority as Priority]
                  } text-md font-bold p-2 rounded-lg`}
                >
                  {note.priority}
                </div>
                <div className="flex flex-col items-end justify-center gap-2">
                  <button
                    className="bg-blue-200 border-blue-300 rounded-lg p-2 text-black hover:bg-blue-600 hover:text-white transition ease-in-out 0.2s cursor-pointe w-8.5"
                    onClick={() => editTask(note.id)}
                  >
                    <SquarePen size={18} />
                  </button>
                  <button
                    className="bg-red-100 border-red-300 rounded-lg p-2 text-red-800 hover:bg-red-800 hover:text-red-300 transition ease-in-out 0.2s cursor-pointer w-8.5"
                    onClick={() => deleteNote(note.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                  {/* <div className="flex align-right text-xs">
                    {formatDate(note.createdAt)}
                  </div> */}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
