// src/pages/TaskDetail.tsx
import { useParams, useNavigate } from "react-router-dom";
import type { Todo } from "../types/todo";

interface TaskDetailProps {
  todos: Todo[];
}

const TaskDetail = ({ todos }: TaskDetailProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Cari data di dalam array berdasarkan ID dari URL
  const task = todos.find((item) => item.id === Number(id));

  if (!task) {
    return (
      <div>
        <p>Tugas tidak ditemukan!</p>
        <button onClick={() => navigate("/")}>Kembali</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd" }}>
      <button onClick={() => navigate("/")}>← Kembali</button>
      <h1>{task.title}</h1>
      <p>Status: {task.completed ? "✅ Selesai" : "❌ Belum Selesai"}</p>
    </div>
  );
};

export default TaskDetail;
