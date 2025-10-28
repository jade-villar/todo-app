import "./TodoCount.css";

export function TodoCount({ todos, setTodos }) {
  const remainingTodos = todos.filter((todo) => {
    return !todo.done;
  }).length;

  function clearTodo() {
    const confirmClearAll = window.confirm("Are you sure you want to clear all todos?");
    
    confirmClearAll && setTodos([]);
  }

  return (
    <section className="footer">
      <p>
        Remaining tasks: {remainingTodos} out of {todos.length}
      </p>
      <button className="clear-all-button" onClick={clearTodo}>Clear all</button>
    </section>
  );
}
