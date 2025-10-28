import { useEffect, useState } from "react";
import "./TodoInput.css";

export function TodoInput({ todos, setTodos }) {
  const [inputText, setInputText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function saveInputTextKeyDown(event) {
    if (event.key === "Enter") {
      addTodo();
    }
  }

  function addTodo() {
    if (inputText === "") {
      return;
    } else {
      setTodos([
        ...todos,
        {
          todo: inputText,
          id: crypto.randomUUID(),
          done: false,
        },
      ]);
    }
    setInputText("");
  }

  return (
    <section className="todo-input-section">
      <input
        type="text"
        value={inputText}
        onChange={saveInputText}
        onKeyDown={saveInputTextKeyDown}
        placeholder="Add Todo"
      />
      <button onClick={addTodo}>Add</button>
    </section>
  );
}