import { useState } from 'react'

function InlineEditList() {
  const [items, setItems] = useState([
    { id: 1, name: 'Read React docs' },
    { id: 2, name: 'Build mini app' },
    { id: 3, name: 'Practice hooks' },
  ])
  const [editingId, setEditingId] = useState(null)
  const [editingValue, setEditingValue] = useState('')

  const startEditing = (item) => {
    setEditingId(item.id)
    setEditingValue(item.name)
  }

  const handleSave = (idToSave) => {
    const cleanText = editingValue.trim()

    if (!cleanText) {
      return
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === idToSave ? { ...item, name: cleanText } : item,
      ),
    )
    setEditingId(null)
    setEditingValue('')
  }

  return (
    <div className="challenge-content">
      <ul>
        {items.map((item) => (
          <li key={item.id} className="item-row">
            {editingId === item.id ? (
              <>
                <input
                  type="text"
                  value={editingValue}
                  onChange={(event) => setEditingValue(event.target.value)}
                />
                <button onClick={() => handleSave(item.id)}>Save</button>
              </>
            ) : (
              <>
                <span>{item.name}</span>
                <button onClick={() => startEditing(item)}>Edit</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default InlineEditList