import { useState } from 'react'

function LevelSelect() {
  const [level, setLevel] = useState('Beginner')

  return (
    <div className="challenge-content">
      <select value={level} onChange={(event) => setLevel(event.target.value)}>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
      <p>Selected level: {level}</p>
    </div>
  )
}

export default LevelSelect