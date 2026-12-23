
import TodoItem from "./TodoItem";

function TodoList({ todos, onHapus, onToggle }) {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty">Belum ada tugas.</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onHapus={onHapus}
            onToggle={onToggle}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;
