import { FaSortUp, FaSortDown } from "react-icons/fa";
import Pagination from "../components/pagination";
import { SearchOutlined } from "@ant-design/icons";
import { useTodos } from "../context/todoContext";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Input } from "antd";
import { fetchTodos, deleteTodos } from "../api/todoApi";

export const ToDoListPage = () => {
  const { todos, setTodos } = useTodos();
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [ordering, setOrdering] = useState("titel");
  const [next, setNext] = useState<string | null | undefined>(null);
  const [previous, setPrevious] = useState<string | null | undefined>(null);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const data = await fetchTodos({
          searchText,
          statusFilter,
          ordering,
          page: currentPage,
          pageSize: 5,
        });
        setNext(data.next);
        setPrevious(data.previous);
        setTodos(data.results);
      } catch (err) {
        console.error(err);
      }
    };
    loadTodos();
  }, [searchText, statusFilter, ordering, currentPage]);

  const handleSort = (field: string) => {
    if (ordering === field) setOrdering(`-${field}`);
    else if (ordering === `-${field}`) setOrdering(field);
    else setOrdering(field);
  };

  const isAscending = ordering === "titel";
  const isDescending = ordering === "-titel";

  const handleSelectToggle = (index: number) => {
    setSelectedIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleDelete = async () => {
    const selectedToDelete = selectedIndexes.map((i) => todos[i]);
    if (!selectedToDelete.length) return;

    try {
      await deleteTodos(selectedToDelete);
      setTodos((prev) =>
        prev.filter((todo) => !selectedToDelete.some((t) => t.id === todo.id))
      );
      setSelectedIndexes([]);
    } catch {
      alert("Failed to delete one or more todos.");
    }
  };

  return (
    <>
      <div className="flex justify-between items-center w-[75%] mx-auto mt-20 max-sm:flex-col max-sm:items-center max-sm:gap-3">
        <h1 className="text-3xl font-bold text-[#2F355C] text-center flex-1 max-sm:text-2xl max-sm:text-left">
          My To-Do List
        </h1>
        <div className="max-w-75 ml-4 max-sm:ml-0 max-sm:w-full">
          <Input
            placeholder="In der Tabelle suchen..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
            className="max-sm:w-full"
          />
        </div>
      </div>
      <div className="flex flex-col gap-5 mt-6">
        <div className="flex flex-row gap-3 ml-[13%] max-sm:ml-0 max-sm:justify-center max-sm:gap-2">
          <Link
            to="/create"
            state={{ isEditMode: false }}
            className="bg-green-400 table-button hover:bg-green-500 table-button-r"
          >
            Erstellen
          </Link>
          {/* Edit button: only if exactly one row selected */}
          {selectedIndexes.length === 1 && (
            <Link
              to="/edit"
              className="bg-yellow-400 table-button hover:bg-yellow-500  table-button-r"
              state={{
                isEditMode: true,
                todo: todos[selectedIndexes[0]],
              }}
            >
              Bearbeiten
            </Link>
          )}

          {/* Delete: show if at least one selected */}
          {selectedIndexes.length > 0 && (
            <button
              className="bg-red-600 table-button  hover:bg-red-700 table-button-r"
              onClick={handleDelete}
            >
              Löschen
            </button>
          )}
        </div>

        {/* Table section */}
        <table className="w-[75%] border-collapse border border-gray-300 text-left mr-auto ml-auto mb-20  max-sm:w-[95%] max-sm:text-xs max-sm:table-fixed max-sm:overflow-x-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="table-header text-center">Select</th>
              <th className="table-header cursor-pointer select-none table-header-r" onClick={() => handleSort("titel")}>
                <div className="flex items-center max-sm:justify-center ">
                  <span className="mr-2">Titel</span>
                  <div className="flex flex-col">
                    <FaSortUp
                      className={`text-xs ${isAscending ? "text-blue-500" : "text-gray-400"}`}
                    />
                    <FaSortDown
                      className={`text-xs -mt-1 ${isDescending ? "text-blue-500" : "text-gray-400"}`}
                    />
                  </div>
                </div>
              </th>
              <th className="table-header table-header-r max-sm:wrap-break-word max-sm:text-center">Beschreibung</th>
              <th className="table-header">
                <div className="flex items-center justify-center gap-1 max-sm:flex-col max-sm:items-start">
                  <span>Status</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border border-gray-300 rounded px-1 py-0.5 text-sm ml-2 max-sm:ml-0 max-sm:mt-1 max-sm:w-full"
                  >
                    <option value="">Alle</option>
                    <option value="offen">Offen</option>
                    <option value="in_bearbeitung">In Bearbeitung</option>
                    <option value="erledigt">Erledigt</option>
                  </select>
                </div>
              </th>
              <th
                className="table-header cursor-pointer select-none table-header-r"
                onClick={() => handleSort("erstellt_am")}
              >
                <div className="flex items-center max-sm:px-0.3 max-sm:py-0.5 max-sm:wrap-break-word">
                  <span className="mr-2">Datum</span>
                  <div className="flex flex-col">
                    <FaSortUp
                      className={`text-xs ${isAscending ? "text-blue-500" : "text-gray-400"}`}
                    />
                    <FaSortDown
                      className={`text-xs -mt-1 ${isDescending ? "text-blue-500" : "text-gray-400"}`}
                    />
                  </div>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {todos.map((todo, index) => {
              const isSelected = selectedIndexes.includes(index);
              return (<tr key={index}
                className={`hover:bg-gray-50 cursor-pointer ${isSelected ? "bg-gray-200" : ""
                  }`}
                onClick={() => handleSelectToggle(index)}>

                <td className="table-header text-center">
                  <div
                    className={`w-5 h-5 mx-auto border rounded-sm ${isSelected ? "bg-black" : ""
                      }`}
                  ></div>
                </td>
                <td className="table-header table-item">{todo.titel}</td>
                <td className="table-header table-item">{todo.beschreibung}</td>
                <td className="table-header capitalize table-item">{todo.status}</td>
                <td className="table-header capitalize table-item">{new Date(todo.erstellt_am!).toLocaleString("de-DE", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}</td>
              </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <Pagination
        currentPage={currentPage}
        onPageChange={(page) => setCurrentPage(page)}
        previous={previous}
        next={next}
      />
    </>
  )
}

export default ToDoListPage;