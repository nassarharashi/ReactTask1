import { useMemo, useState } from 'react'

function MemoSearchList() {
  const [query, setQuery] = useState('')
  const [items] = useState(
    Array.from({ length: 500 }, (_, index) => `Learning Item ${index + 1}`),
  )

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.toLowerCase()
    return items.filter((item) => item.toLowerCase().includes(normalizedQuery))
  }, [items, query])

  return (
    <div className="challenge-content">
      <input
        type="text"
        placeholder="Search large list"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p>Found: {filteredItems.length}</p>
      <ul className="limited-list">
        {filteredItems.slice(0, 20).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default MemoSearchList