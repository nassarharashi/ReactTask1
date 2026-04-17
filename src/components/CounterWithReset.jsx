import { useState } from 'react'

function CounterWithReset() {
  const [count, setCount] = useState(0)

  return (
    <div className="challenge-content">
      <p>Count: {count}</p>
      <div className="row">
        <button onClick={() => setCount((prevCount) => prevCount + 1)}>Increase</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  )
}

export default CounterWithReset