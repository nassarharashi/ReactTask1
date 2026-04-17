import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="challenge-content">
      <p>Count: {count}</p>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>Increase</button>
    </div>
  )
}

export default Counter