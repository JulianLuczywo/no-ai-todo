import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Replace the local array with db point here

    const todos = [
      {
        id: 1,
        message: "Buy groceries",
        priority: "high",
        completed: false,
        createdAt: "2025-08-14T18:18:15.000Z",
      },
      {
        id: 2,
        message: "Walk the dog",
        priority: "medium",
        completed: true,
        createdAt: "2025-08-15T18:18:15.000Z",
      },
      {
        id: 3,
        message: "Do laundry",
        priority: "low",
        completed: false,
        createdAt: "2025-08-12T18:18:15.000Z",
      },
    ];

    return NextResponse.json({ todos }, { status: 200 });
  } catch (error) {
    console.log("Error fetching todos:", error);
    return NextResponse.json(
      { error: "Failed to fetch todos" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message, priority } = await request.json();

    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    if (!["low", "medium", "high"].includes(priority)) {
      return NextResponse.json(
        { error: "Priority is required" },
        { status: 400 }
      );
    }

    const newTodo = {
      //TODO: Add id generation logic here
      id: 1,
      message: message.trim(),
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    console.log("Adding todo:", { message, priority });
    return NextResponse.json({ newTodo }, { status: 201 });
  } catch (error) {
    console.log("Error adding todo:", error);
    return NextResponse.json({ error: "Failed to add todo" }, { status: 500 });
  }
}
