import { useState } from 'react'

function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Read React basics', done: false },
    { id: 2, text: 'Practice state updates', done: true },
    { id: 3, text: 'Build a small component', done: false },
  ])

  const toggleTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    )
  }

  return (
    <div className="challenge-content">
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className="item-row">
            <label className="item-row">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span className={task.done ? 'done-text' : ''}>{task.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList