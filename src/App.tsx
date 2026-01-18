import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { Home } from "./pages/Home";
import TaskDetail from "./pages/TaskDetail";
import Navbar from "./components/Navbar";
import type { Todo } from "./types/todo";

const App = () => {
  // Data dummy sebagai pengganti API
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Belajar React Basics", completed: true },
    { id: 2, title: "Memahami TypeScript", completed: false },
    { id: 3, title: "Implementasi React Router", completed: false },
  ]);

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <main style={{ padding: "20px" }}>
          <Routes>
            {/* Kirim data todos dan fungsi delete ke Home */}
            <Route
              path="/"
              element={<Home todos={todos} onDelete={handleDelete} />}
            />

            {/* Kirim data todos ke TaskDetail agar bisa difilter di sana */}
            <Route path="/task/:id" element={<TaskDetail todos={todos} />} />

            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
