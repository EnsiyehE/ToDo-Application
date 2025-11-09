import axios from "axios";
import type { ToDo } from "../context/todoContext";



/** Fetch todos with optional filters and pagination info */
export const fetchTodos = async ({
  searchText = "",
  statusFilter = "",
  ordering = "",
  page = 1,
  pageSize = 10, // default page size
}: {
  searchText?: string;
  statusFilter?: string;
  ordering?: string;
  page?: number;
  pageSize?: number;
}) => {
  try {
    const params: Record<string, string | number> = {
      page,       // always include page
      page_size: pageSize, // include page_size parameter
    };

    if (searchText.trim()) params.search = searchText;
    if (statusFilter.trim()) params.status = statusFilter;
    if (ordering) params.ordering = ordering;

    const queryString = new URLSearchParams(params as Record<string, string>).toString();
    const endpoint = `/todos/?${queryString}`;
    console.log("Fetching todos from:", endpoint);

    const res = await axios.get(endpoint);
    const data = res.data;

    // Return both results and pagination info
    return {
      results: data.results || data,
      next: data.next || null,
      previous: data.previous || null,
      count: data.count || null,
    };
  } catch (err) {
    console.error("Error fetching todos:", err);
    throw err;
  }
};

/** Delete multiple todos */
export const deleteTodos = async (todosToDelete: ToDo[]) => {
  try {
    await Promise.all(
      todosToDelete.map((todo) => axios.delete(`/todos/${todo.id}/`))
    );
  } catch (err) {
    console.error("Error deleting todos:", err);
    throw err;
  }
};
