import { useEffect, useState } from "react";
import "./TodoList.css";

export function TodoList({ todos, setTodos }) {
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    console.log(todos);
  }, [todos]);

  function toggleEditTodo(id) {
    setEditingId(editingId === id ? null : id);
  }

  function doneTodo(id) {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, done: !todo.done };
        } else {
          return todo;
        }
      })
    );
  }

  function deleteTodo(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this todo?"
    );

    if (confirmDelete) {
      setTodos(
        todos.filter((todo) => {
          return todo.id !== id;
        })
      );
    }
  }

  function updateTodo(id, newValue) {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, todo: newValue };
        } else {
          return todo;
        }
      })
    );
  }

  function updateTodoKeyDown(event) {
    if (event.key === "Enter") {
      toggleEditTodo();
    }
  }

  return (
    <ul>
      {todos.map((todo) => {
        return (
          <li key={todo.id}>
            <label htmlFor={todo.id} className={todo.done ? "done" : ""}>
              <div>
                <input
                  type="checkbox"
                  name="todos"
                  id={todo.id}
                  checked={todo.done}
                  onChange={() => {
                    doneTodo(todo.id);
                  }}
                />
                <span className="checkmark"></span>
              </div>
              {editingId == todo.id ? (
                <input
                  className="edit-todo-input"
                  autoFocus
                  type="text"
                  value={todo.todo}
                  onChange={(event) => {
                    updateTodo(todo.id, event.target.value);
                  }}
                  onKeyDown={updateTodoKeyDown}
                />
              ) : (
                todo.todo
              )}
            </label>
            <button
              className="edit-todo-button"
              onClick={() => {
                toggleEditTodo(todo.id);
              }}
            >
              <img
                src="/edit.svg"
                alt="edit icon"
                width={12}
                height={12}
              />
            </button>
            <button
              className="delete-todo-button"
              onClick={() => {
                deleteTodo(todo.id);
              }}
            >
              <span className="x-button"></span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
