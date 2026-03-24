import "./App.css";
import React, { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  useEffect(function () {
    const getTodos = async function () {
      const res = await fetch("http://localhost:4000/todos");
      const data = await res.json();
      setTodos(data);
    };
    getTodos();
  }, []);

  return (
    <>
      <h1>Todo List</h1>
      <form>
        <input></input>
        <button
          type="submit"
          onChange={function (e) {
            e.target.value;
          }}
        >
          추가
        </button>
      </form>
      <h2>할일 목록</h2>
      <ul>
        {todos.map(function (t) {
          {
            <li>
              <p>{t.title}</p>
            </li>;
          }
        })}
      </ul>
      <h2>완료 목록</h2>
      <ul></ul>
    </>
  );
}

export default App;
