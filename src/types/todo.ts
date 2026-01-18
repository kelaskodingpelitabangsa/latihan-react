// Definisi bentuk data Todo
export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  description?: string; // Tanda tanya (?) berarti opsional
}
