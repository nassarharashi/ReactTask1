import { useEffect, useState } from 'react'

function CountdownTimer() {
  const [count, setCount] = useState(10)

  useEffect(() => {
    if (count === 0) {
      return undefined
    }

    const intervalId = setInterval(() => {
      setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0))
    }, 1000)

    return () => clearInterval(intervalId)
  }, [count])

  return (
    <div className="challenge-content">
      <p>Countdown: {count}</p>
      <button onClick={() => setCount(10)}>Restart</button>
    </div>
  )
}

export default CountdownTimer