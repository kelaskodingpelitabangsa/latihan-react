// src/pages/Home.tsx
import { TaskCard } from "../components/TaskCard";
import type { Todo } from "../types/todo";

interface HomeProps {
  todos: Todo[];
  onDelete: (id: number) => void;
}

export const Home = ({ todos, onDelete }: HomeProps) => {
  return (
    <div>
      <h1>Daftar Tugas</h1>
      {todos.length === 0 ? (
        <p>Tidak ada tugas tersisa.</p>
      ) : (
        todos.map((todo) => (
          <TaskCard key={todo.id} task={todo} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};
