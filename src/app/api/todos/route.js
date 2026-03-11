// API route: GET, POST /api/todos
// Minh họa CRUD API cơ bản

// Fake database (in-memory)
let todos = [
    { id: 1, title: "Học Next.js", completed: false },
    { id: 2, title: "Setup Zustand", completed: true },
    { id: 3, title: "Viết tests", completed: false },
];

export async function GET() {
    return Response.json({ todos });
}

export async function POST(request) {
    const body = await request.json();

    if (!body.title || typeof body.title !== "string") {
        return Response.json({ error: "Title is required" }, { status: 400 });
    }

    const newTodo = {
        id: Date.now(),
        title: body.title.trim(),
        completed: false,
    };

    todos.push(newTodo);
    return Response.json({ todo: newTodo }, { status: 201 });
}

export async function PATCH(request) {
    const body = await request.json();
    const todo = todos.find((t) => t.id === body.id);

    if (!todo) {
        return Response.json({ error: "Todo not found" }, { status: 404 });
    }

    todo.completed = !todo.completed;
    return Response.json({ todo });
}

export async function DELETE(request) {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    const clearCompleted = searchParams.get("clearCompleted");

    if (clearCompleted === "true") {
        todos = todos.filter((t) => !t.completed);
        return Response.json({ todos });
    }

    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) {
        return Response.json({ error: "Todo not found" }, { status: 404 });
    }

    todos.splice(index, 1);
    return Response.json({ success: true });
}
