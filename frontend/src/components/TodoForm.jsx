import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const TodoForm = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // 🔹 Fetch todos from backend
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todo");
      setTodos(res.data.data || res.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // 🔹 Add new todo
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    try {
      await axios.post("http://localhost:5000/api/todo", { task });
      setTask("");
      fetchTodos();
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  // 🔹 Toggle complete/incomplete
  const handleToggle = async (id, completed) => {
    try {
      await axios.patch(`http://localhost:5000/api/todo/${id}`, {
        completed: !completed,
      });
      fetchTodos();
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  // 🔹 Delete todo
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todo/${id}`);
      fetchTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  // 🔹 Edit todo
  const handleEdit = (id, currentTask) => {
    setEditId(id);
    setEditText(currentTask);
  };

  const handleSaveEdit = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/todo/${id}`, {
        task: editText,
      });
      setEditId(null);
      setEditText("");
      fetchTodos();
    } catch (error) {
      console.error("Error editing todo:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-blue-600 mb-6"
      >
        MERN Todo App
      </motion.h1>

      {/* Add Todo */}
      <form
        onSubmit={handleAdd}
        className="bg-white shadow-lg rounded-xl p-5 w-full max-w-md flex justify-between items-center"
      >
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter your task..."
          className="border rounded-lg p-2 w-3/4 outline-none"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg px-4 py-2 ml-2"
        >
          Add
        </button>
      </form>

      {/* Todo List */}
      <ul className="mt-6 w-full max-w-md">
        {todos.length === 0 ? (
          <p className="text-center text-gray-500 mt-4">No todos found 💤</p>
        ) : (
          todos.map((todo) => (
            <motion.li
              key={todo._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-between items-center bg-white shadow-md rounded-lg p-3 mb-3"
            >
              {/* Task Section */}
              {editId === todo._id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border rounded-lg p-2 w-2/3 outline-none"
                />
              ) : (
                <span
                  onClick={() => handleToggle(todo._id, todo.completed)}
                  className={`cursor-pointer text-lg ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.task}
                </span>
              )}

              {/* Buttons */}
              <div className="flex items-center gap-2">
                {editId === todo._id ? (
                  <button
                    onClick={() => handleSaveEdit(todo._id)}
                    className="text-green-600 font-medium"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(todo._id, todo.task)}
                    className="text-blue-600 font-medium"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => handleDelete(todo._id)}
                  className="text-red-500 font-medium"
                >
                  Delete
                </button>
              </div>
            </motion.li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TodoForm;
