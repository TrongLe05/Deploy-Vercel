"use client";

// Trang Zustand - demo state management
// "use client" vì Zustand hooks chỉ chạy ở client

import { useEffect, useState } from "react";
import useCounterStore from "@/store/counterStore";
import useTodoStore from "@/store/todoStore";

export default function ZustandPage() {
    // Counter store
    const { count, increment, decrement, reset } = useCounterStore();

    // Todo store
    const { todos, loading, error, fetchTodos, addTodo, toggleTodo, removeTodo, clearCompleted } =
        useTodoStore();

    const [newTodo, setNewTodo] = useState("");

    useEffect(() => {
        fetchTodos();
    }, [fetchTodos]);

    const handleAddTodo = (e) => {
        e.preventDefault();
        if (newTodo.trim()) {
            addTodo(newTodo.trim());
            setNewTodo("");
        }
    };

    return (
        <div className="container">
            <div className="page-header">
                <h1>Zustand State Management</h1>
                <p>
                    Zustand là thư viện state management nhẹ, không cần Provider wrapper.
                </p>
            </div>

            {/* Counter Demo */}
            <div className="card card-blue">
                <h2>Counter Demo</h2>
                <div className="counter-row">
                    <button onClick={decrement} className="btn btn-counter">−</button>
                    <span className="counter-display">{count}</span>
                    <button onClick={increment} className="btn btn-counter">+</button>
                    <button onClick={reset} className="btn" style={{ marginLeft: "0.5rem" }}>Reset</button>
                </div>
            </div>

            {/* Todo Demo */}
            <div className="card card-green">
                <h2>Todo List (Zustand + API)</h2>

                <form onSubmit={handleAddTodo} className="input-row">
                    <input
                        type="text"
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        placeholder="Thêm todo mới..."
                        className="input"
                    />
                    <button type="submit" className="btn btn-success">Thêm</button>
                </form>

                {loading && <p style={{ marginTop: "1rem", color: "var(--text-secondary)" }}>Đang tải...</p>}
                {error && <p style={{ marginTop: "1rem", color: "var(--danger)" }}>{error}</p>}

                <ul className="todo-list">
                    {todos.map((todo) => (
                        <li key={todo.id} className="todo-item">
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo.id)}
                            />
                            <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
                                {todo.title}
                            </span>
                            <button onClick={() => removeTodo(todo.id)} className="btn btn-danger-outline">
                                Xoá
                            </button>
                        </li>
                    ))}
                </ul>

                {todos.some((t) => t.completed) && (
                    <button onClick={clearCompleted} className="btn" style={{ marginTop: "1rem" }}>
                        Xoá các todo đã hoàn thành
                    </button>
                )}
            </div>

            <div className="card card-yellow">
                <h3>Zustand Key Points</h3>
                <ul className="tips">
                    <li>Không cần Provider/Context wrapper</li>
                    <li>Store là hook, dùng trực tiếp trong component</li>
                    <li>Hỗ trợ async actions (gọi API)</li>
                    <li>Chỉ re-render component khi state thay đổi</li>
                    <li>~1KB bundle size, rất nhẹ</li>
                </ul>
            </div>

            <a href="/" className="back-link">← Về trang chủ</a>
        </div>
    );
}
