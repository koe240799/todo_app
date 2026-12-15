import {TodoList} from "./TodoList.tsx";
import {TodoInput} from "./TodoInput.tsx";
import type {Todo, TodoFormData} from "./todo.ts";
import {useState} from "react";

const initialTodos: Todo[] = [
    {id: 1, text: "Learn Java", priority: "normal", done: false},
    {id: 2, text: "Learn React", priority: "high", done: false},
    {id: 3, text: "Learn Kotlin", priority: "low", done: false},
];

// SCHRITT 5 --> ReRender --> Props TodoList
export function App() {
    const [todos, setTodos] = useState<Todo[]>(initialTodos);


    // SCHRITT 4 --> STATE
    function handleAdd(todo: TodoFormData) {
        const newTodo: Todo = {
            id: todos.length + 1,
            text: todo.text,
            priority: todo.priority,
            done:todo.done,
        };
        setTodos([...todos, newTodo])
    }

    function handleClearAll() {
        setTodos([]);
    }

    function handleDelete(id: number) {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    }

    function handleToggle(id: number) {
        setTodos(todos.map(todo => todo.id === id
        ?{...todo, done:!todo.done}:todo))
    }


    return (
        <main>

            <TodoList title="TODO's" todos={todos}
                      onDelete={handleDelete} onToggle={handleToggle} />

            {/*SCHRITT 1 --> TodoInput*/}
            <TodoInput onAdd={handleAdd} onClearAll={handleClearAll}/>
        </main>
    )
}
