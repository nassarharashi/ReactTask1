import { useState } from 'react'

function AvailableItems() {
  const [showAvailableOnly, setShowAvailableOnly] = useState(false)

  const items = [
    { id: 1, name: 'Notebook', available: true },
    { id: 2, name: 'Pen', available: false },
    { id: 3, name: 'Backpack', available: true },
    { id: 4, name: 'Marker', available: false },
  ]

  const displayedItems = showAvailableOnly
    ? items.filter((item) => item.available)
    : items

  return (
    <div className="challenge-content">
      <button onClick={() => setShowAvailableOnly((prevState) => !prevState)}>
        Show Available Only
      </button>

      <ul>
        {displayedItems.map((item) => (
          <li key={item.id}>
            {item.name} ({item.available ? 'Available' : 'Not Available'})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AvailableItems