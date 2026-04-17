import { useState } from 'react'

function CharacterCounter() {
  const [value, setValue] = useState('')

  return (
    <div className="challenge-content">
      <input
        type="text"
        placeholder="Type something"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <p>Characters: {value.length}</p>
    </div>
  )
}

export default CharacterCounter