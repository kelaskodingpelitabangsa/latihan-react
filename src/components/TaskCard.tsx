// src/components/TaskCard.tsx
import { Link } from "react-router-dom";
import type { Todo } from "../types/todo";

interface TaskCardProps {
  task: Todo;
  onDelete: (id: number) => void;
}

export const TaskCard = ({ task, onDelete }: TaskCardProps) => {
  return (
    <div
      style={{
        border: "1px solid #eee",
        padding: "10px",
        marginBottom: "10px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h3>{task.title}</h3>
        {/* Link ke halaman detail */}
        <Link to={`/task/${task.id}`}>Lihat Detail</Link>
      </div>
      <button onClick={() => onDelete(task.id)} style={{ color: "red" }}>
        Hapus
      </button>
    </div>
  );
};
