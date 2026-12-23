
function TodoStats({ todos }) {
  const total = todos.length;
  const selesai = todos.filter((todo) => todo.selesai).length;
  const belumSelesai = total - selesai;

  return (
    <div className="todo-stats">
      <p>Total tugas: {total}</p>
      <p>Selesai: {selesai}</p>
      <p>Belum selesai: {belumSelesai}</p>
    </div>
  );
}

export default TodoStats;
