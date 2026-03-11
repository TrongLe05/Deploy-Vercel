// Test Todo Store
import useTodoStore from "@/store/todoStore";

beforeEach(() => {
    useTodoStore.setState({
        todos: [
            { id: 1, title: "Test Todo 1", completed: false },
            { id: 2, title: "Test Todo 2", completed: true },
        ],
        loading: false,
        error: null,
    });
});

describe("Todo Store", () => {
    it("should have initial todos", () => {
        const { todos } = useTodoStore.getState();
        expect(todos).toHaveLength(2);
    });

    it("should toggle todo completion", () => {
        const { toggleTodo } = useTodoStore.getState();
        toggleTodo(1);
        const { todos } = useTodoStore.getState();
        expect(todos[0].completed).toBe(true);
    });

    it("should remove a todo", () => {
        const { removeTodo } = useTodoStore.getState();
        removeTodo(1);
        const { todos } = useTodoStore.getState();
        expect(todos).toHaveLength(1);
        expect(todos[0].id).toBe(2);
    });

    it("should clear completed todos", () => {
        const { clearCompleted } = useTodoStore.getState();
        clearCompleted();
        const { todos } = useTodoStore.getState();
        expect(todos).toHaveLength(1);
        expect(todos[0].completed).toBe(false);
    });
});
