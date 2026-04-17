import { useState } from 'react'

function AddItemList() {
  const [items, setItems] = useState(['Apple', 'Banana'])
  const [newItem, setNewItem] = useState('')

  const handleAddItem = () => {
    const cleanText = newItem.trim()

    if (!cleanText) {
      return
    }

    setItems((prevItems) => [...prevItems, cleanText])
    setNewItem('')
  }

  return (
    <div className="challenge-content">
      <div className="row">
        <input
          type="text"
          value={newItem}
          onChange={(event) => setNewItem(event.target.value)}
          placeholder="Type a new item"
        />
        <button onClick={handleAddItem}>Add</button>
      </div>

      <ul>
        {items.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default AddItemList