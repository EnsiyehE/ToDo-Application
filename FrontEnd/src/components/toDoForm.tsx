import { useFormik } from "formik";
import { useLocation, useNavigate } from "react-router-dom";
import type { ToDo } from "../context/todoContext";
import { useTodos } from "../context/todoContext";
import axios from "axios";

export const ToDoForm = () => {
    const { setTodos } = useTodos();
    const navigate = useNavigate();
    const location = useLocation();

    const { isEditMode, todo } = (location.state as
        | { isEditMode: boolean; todo?: ToDo }
        | undefined) || { isEditMode: false };

    const initialValues: ToDo = isEditMode && todo
        ? todo
        : { titel: "", beschreibung: "", status: "offen" };

    const formik = useFormik<ToDo>({
        initialValues,
        enableReinitialize: true,
        validate: (values) => {
            const errors: { title?: string } = {};
            if (!values.titel) {
                errors.title = "Titel ist erforderlich";
            }
            return errors;
        },
        onSubmit: async (values, { resetForm }) => {
            try {
                if (isEditMode) {
                    const response = await axios.put(`/todos/${values.id}/`, values);
                    console.log("Response after update:", response.data);
                    setTodos(prev => prev.map(todo => (todo.id === response.data.id ? response.data : todo)));
                } else {
                    const response = await axios.post("/todos/", values);
                    setTodos(prev => [...prev, response.data]);
                }
                resetForm({
                    values: { titel: "", beschreibung: "", status: "offen" },
                });
                navigate("/");
            } catch (err) {
                console.error("Error submitting form:", err);
            }
        },
    });
    return (
        <>
            <div
                onClick={() => navigate("/")}
                className="flex items-center gap-2 self-start ml-[28%] mb-3 mt-8 cursor-pointer text-[#2F355C] text-lg  hover:underline">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-5 h-5  animate-bounce"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                </svg>
                <span className="text-lg font-medium max-sm:text-sm">Back to To-Do List</span>
            </div>
            <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6 bg-white w-[45%] min-h-[600px] ml-auto mr-auto mt-10 shadow shadow-gray-500/30 rounded-[11px] pt-15 px-24 pb-24 max-sm:w-[95%] max-sm:px-4 max-sm:pt-4 max-sm:pb-4 max-sm:gap-3 max-sm:text-sm">
                <div>
                    <label htmlFor="titel" className="label max-sm:text-center max-sm:text-sm">
                        Titel *
                    </label>
                    <input
                        id="titel"
                        name="titel"
                        type="text"
                        placeholder="Titel eingeben ..."
                        onChange={formik.handleChange}
                        value={formik.values.titel}
                        className="input border max-sm:text-sm "
                    />
                    {formik.errors.titel && formik.touched.titel && (
                        <div className="text-red-500 text-sm mt-1">{formik.errors.titel}</div>
                    )}

                    <div className="mt-5 relative">
                        <label htmlFor="beschreibung" className="label max-sm:text-sm max-sm:text-center">
                            Beschreibung
                        </label>
                        <textarea
                            id="beschreibung"
                            name="beschreibung"
                            placeholder="Geben Sie Ihre Beschreibung ein..."
                            onChange={formik.handleChange}
                            maxLength={500}
                            value={formik.values.beschreibung}
                            className="input h-48 max-sm:text-sm "
                        />
                        <small className="absolute bottom-1 right-2  text-zinc-600 p-2">{formik.values.beschreibung?.length}/500</small>
                    </div>

                    {/* Status */}
                    <div className="mt-5">
                        <label htmlFor="status" className="label max-sm:text-center max-sm:text-sm ">
                            Status
                        </label>
                        <select
                            id="status"
                            name="status"
                            onChange={formik.handleChange}
                            value={formik.values.status}
                            className="input border max-sm:text-sm"
                        >
                            <option value="offen">offen</option>
                            <option value="in_bearbeitung">in_bearbeitung</option>
                            <option value="erledigt">erledigt</option>
                        </select>
                    </div>
                </div>
                <div className="flex items-center justify-end mt-8 max-sm:justify-center max-sm:mt-4">
                    <button type="submit" className="bg-[#666666] p-4 text-white cursor-pointer w-[30%] h-[90%] text-sm rounded-md max-sm:w-[70%] max-sm:px-6 max-sm:py-3 max-sm:text-sm"><div className="flex justify-center"><div className="flex gap-4 items-center"> {isEditMode ? "Aktualisieren" : "Erstellen"}
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 495.003 495.003" xmlSpace="preserve" className="w-4 h-4 fill-white"><path d="M164.711 456.687a8.007 8.007 0 0 0 4.266 7.072 7.992 7.992 0 0 0 8.245-.468l55.09-37.616-67.6-32.22v63.232zM492.431 32.443a8.024 8.024 0 0 0-5.44-2.125 7.89 7.89 0 0 0-3.5.816L7.905 264.422a14.154 14.154 0 0 0 .153 25.472L133.4 349.618l250.62-205.99-219.565 220.786 156.145 74.4a14.115 14.115 0 0 0 6.084 1.376c1.768 0 3.519-.322 5.186-.977a14.188 14.188 0 0 0 7.97-7.956l154.596-390a7.968 7.968 0 0 0-2.005-8.814z"></path></svg>
                    </div>
                    </div>
                    </button>
                </div>
            </form>
        </>
    )
};

export default ToDoForm;