import { useState, useEffect } from "react";

function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");

  // localStorage保存
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // タスク追加
  const addTask = () => {
    if (text === "") return;

    setTasks([...tasks, { text: text, done: false }]);
    setText("");
  };

  // 完了チェック
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  // 削除
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // 編集
  const editTask = (index) => {
    const newText = prompt("編集してください", tasks[index].text);

    if (newText === null || newText === "") return;

    const newTasks = [...tasks];
    newTasks[index].text = newText;

    setTasks(newTasks);
  };

  // Enterキー追加
  const handleKey = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="container">
      <h1>React ToDoアプリ</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKey}
        placeholder="タスク入力"
      />

      <button onClick={addTask}>追加</button>

      <div>
        <button onClick={() => setFilter("all")}>全部</button>
        <button onClick={() => setFilter("active")}>未完了</button>
        <button onClick={() => setFilter("done")}>完了</button>
      </div>

      <ul>
        {tasks
          .filter((task) => {
            if (filter === "active") return !task.done;
            if (filter === "done") return task.done;
            return true;
          })
          .map((task, index) => (
            <li key={index}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(index)}
              />

              <span
                style={{
                  textDecoration: task.done ? "line-through" : "none",
                  marginLeft: "10px",
                }}
              >
                {task.text}
              </span>

              <button
                onClick={() => deleteTask(index)}
                style={{ marginLeft: "10px" }}
              >
                削除
              </button>

              <button
                onClick={() => editTask(index)}
                style={{ marginLeft: "5px" }}
              >
                編集
              </button>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;