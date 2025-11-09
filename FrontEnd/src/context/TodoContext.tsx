import React,{ createContext, useState, useEffect, useContext} from "react";
import axios from "axios";

export interface ToDo {
  id?: number; 
  titel: string;
  beschreibung?: string;
  status?: "offen" | "in_bearbeitung" | "erledigt";
  erstellt_am? : Date;
}

interface TodoContextType {
  todos: ToDo[];
  setTodos: React.Dispatch<React.SetStateAction<ToDo[]>>;
  fetchTodos: () => Promise<void>;
  loading: boolean;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<ToDo[]>([]);
  const [loading, setLoading] = useState(false);

   const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/todos/?page=1&page_size=5");
      console.log(res.data);
      setTodos(res.data.results);
    } catch (err) {
      console.error("Fehler beim Laden der Todos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <TodoContext.Provider value={{ todos, setTodos, fetchTodos, loading }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodos must be used within a TodoProvider");
  return context;
};