
function TodoItem({ todo, onHapus, onToggle }) {
  return (
    <div className={`todo-item ${todo.selesai ? "selesai" : ""}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.selesai}
          onChange={() => onToggle(todo.id)}
        />

        <span>{todo.text}</span>
      </label>

      <button onClick={() => onHapus(todo.id)}>
        Hapus
      </button>
    </div>
  );
}

export default TodoItem;
