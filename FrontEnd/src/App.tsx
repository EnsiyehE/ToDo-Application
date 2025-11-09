import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToDoForm } from './components/toDoForm';
import { ToDoListPage } from './pages/toDoListPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ToDoListPage />} />
        <Route
          path="/create"
          element={
            <ToDoForm/>
          }
        />
        <Route
          path="/edit"
          element={
            <ToDoForm/>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
