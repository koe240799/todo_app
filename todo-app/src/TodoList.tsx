import type {Todo} from "./todo.ts";

type TodoProps = {
    title: string,
    todos: Todo[],
    onDelete: (id: number) => void
    onToggle: (id: number) => void
}

export function TodoList({title, todos, onDelete, onToggle}: TodoProps) {
    if (todos.length === 0) {
        return (
            <section>
                <h2>{title}</h2>
                <p>No Todos available</p>
            </section>
        )
    }

    // SCHRITT 6 --> todos.map ausführen --> UI aktualisieren
    return (
        <section>
            <h1>{title}</h1>
            {todos.map(todo =>
                <div key={todo.id} className="todo-list-elem">

                    <input type="checkbox"
                           id={`todo-${todo.id}`}
                           checked={todo.done} onChange={() => onToggle(todo.id)}/>


                    <label htmlFor={`todo-${todo.id}`}>{todo.text}</label>


                    <span className={`priority-badge priority-${todo.priority}`}>
                        {todo.priority.toUpperCase()}
                    </span>

                    {todo.done && <span className="todo-done">DONE</span>}

                    <button type="button" aria-label="Delete"
                            onClick={() => onDelete(todo.id)}>❌
                    </button>
                </div>)}
        </section>
    )
}