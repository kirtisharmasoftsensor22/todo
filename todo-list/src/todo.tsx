import { useState } from "react";
import "./todo.css"

type Todo = {
    id: number;
    text: string;
}

function Todo() {

    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState<string>("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value)
    }


    const addTodo = () => {
        if (input === "") return
        const newTodo: Todo = {
            id: Date.now(),
            text: input,
        };
        setTodos([...todos, newTodo]);
        setInput("");
    }

    const deleteTodo = (id: number) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    return (
        <div className="box">
            <h2>TODO LIST</h2>

            <div>
                <input
                    type="text"
                    value={input}
                    onChange={handleChange}
                    placeholder="Enter a todo"/>
                    <button type="button" onClick={addTodo}>ADD</button>
            </div>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {todo.text}
                        <button type="button" onClick={() => deleteTodo(todo.id)}>DELETE</button>
                    </li>
                ))}
            </ul>
        </div>
    );

}
export default Todo;
