import { useState } from 'react'

function SearchList() {
  const [query, setQuery] = useState('')

  const names = ['Ahmed', 'Sara', 'Mona', 'Khaled', 'Laila']

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="challenge-content">
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by name"
      />

      <ul>
        {filteredNames.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  )
}

export default SearchList