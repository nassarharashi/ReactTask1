import { useState } from 'react'

function DeleteItemList() {
  const [items, setItems] = useState([
    { id: 1, name: 'Task A' },
    { id: 2, name: 'Task B' },
    { id: 3, name: 'Task C' },
  ])

  const handleDelete = (idToDelete) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== idToDelete))
  }

  return (
    <div className="challenge-content">
      <ul>
        {items.map((item) => (
          <li key={item.id} className="item-row">
            <span>{item.name}</span>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DeleteItemList