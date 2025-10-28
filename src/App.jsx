import { useState } from "react";
import { TodoInput } from "./TodoInput/TodoInput";
import { TodoList } from "./TodoList/TodoList";
import { TodoCount } from "./TodoCount/TodoCount";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );

  return (
    <div className="todo-list-container">
      <header>
        <h2>Your To Do</h2>
        <TodoInput todos={todos} setTodos={setTodos} />
      </header>
      <main>
        <section>
          <TodoList todos={todos} setTodos={setTodos} />
        </section>
      </main>
      <footer>
        <TodoCount todos={todos} setTodos={setTodos} />
      </footer>
    </div>
  );
}

export default App;
