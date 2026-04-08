import { useEffect, useEffectEvent, useState } from "react"

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  function handleAdd(e) {
    e.preventDefault()
    if (task === "") return;

    setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const handleDelete = (id) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  };
  
  const handleToggle = (id) => {
    const updatedTasks = tasks.map((t) => t.id === id ? { ...t, completed: !t.completed } : t)
    setTasks(updatedTasks)
  };

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks])

  return (
    <div className="bg-gray-900 p-5 text-white h-dvh">
      <h1 className="text-center text-4xl font-semibold">Todo App</h1>

      <div className="grid p-5 place-items-center">
        <form className="p-5" onSubmit={handleAdd}>
          <input
            className="w-2xl p-3 focus:bg-gray-600 outline-none px-4 mr-4 bg-gray-700 rounded-sm"
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
          />
          <button className="font-bold cursor-pointer hover:text-gray-200" type="submit">Add</button>
        </form>
        <div>
          {tasks.map((t) => (
            <div key={t.id} className="flex bg-gray-800 w-180 rounded-lg my-3 p-2 px-6  items-center gap-9">
              <input type="checkbox" className="cursor-pointer" checked={t.completed} onChange={() => handleToggle(t.id)} />
              <p className={`text-2xl ${t.completed ? "line-through text-gray-400" : ""}`}>{t.text}</p>
              <button className="text-xl cursor-pointer" onClick={() => handleDelete(t.id)}>❌</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App