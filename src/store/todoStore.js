// Zustand Store - Todo Store
// Zustand không cần Provider, chỉ cần tạo store và sử dụng hook

import { create } from "zustand";

const useTodoStore = create((set) => ({
    // State
    todos: [],
    loading: false,
    error: null,

    // Actions
    fetchTodos: async () => {
        set({ loading: true, error: null });
        try {
            const res = await fetch("/api/todos");
            const data = await res.json();
            set({ todos: data.todos, loading: false });
        } catch {
            set({ error: "Failed to fetch todos", loading: false });
        }
    },

    addTodo: async (title) => {
        try {
            const res = await fetch("/api/todos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title }),
            });
            const data = await res.json();
            if (res.ok) {
                set((state) => ({ todos: [...state.todos, data.todo] }));
            }
        } catch {
            set({ error: "Failed to add todo" });
        }
    },

    toggleTodo: async (id) => {
        set((state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            ),
        }));
        try {
            await fetch("/api/todos", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });
        } catch {
            set({ error: "Failed to toggle todo" });
        }
    },

    removeTodo: async (id) => {
        set((state) => ({
            todos: state.todos.filter((todo) => todo.id !== id),
        }));
        try {
            await fetch(`/api/todos?id=${id}`, { method: "DELETE" });
        } catch {
            set({ error: "Failed to remove todo" });
        }
    },

    clearCompleted: async () => {
        set((state) => ({
            todos: state.todos.filter((todo) => !todo.completed),
        }));
        try {
            await fetch("/api/todos?clearCompleted=true", { method: "DELETE" });
        } catch {
            set({ error: "Failed to clear todos" });
        }
    },
}));

export default useTodoStore;
