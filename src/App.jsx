import { useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  // console.log();
  const handleChange = (e) => {
    setTodo(e.target.value);
  };
  const handleAdd = (e) => {
    e.preventDefault();
    if (todo.trim() === "") return;
    setTodos([...todos, { text: todo, done: false }]);
    setTodo("");
  };
  const handleRm = (idx) => {
    setTodos(todos.filter((__, index) => index !== idx));
  };
  const handleRmAll = () => setTodos([]);

  const handleDone = (idx) => {
    setTodos(
      todos.map((item, index) => {
        return index === idx ? { ...item, done: !item.done } : item;
      })
    );
  };

  return (
    <>
      <h1>Ini adalah To do list</h1>
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Masukan to do list baru...."
          value={todo}
          onChange={handleChange}
        />

        <input style={{ marginLeft: "10px" }} type="submit" value="Tambah" />
      </form>

      <div className="container">
        <button onClick={handleRmAll}>Hapus semua ❌</button>
      </div>

      <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {todos.map((item, index) => (
          <li
            key={index}
            style={{
              textDecoration: item.done ? "line-through" : "none",
              color: item.done ? "gray" : "black",
            }}
          >
            {item.text}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => handleDone(index)}
            >
              ✅
            </button>

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => handleRm(index)}
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
