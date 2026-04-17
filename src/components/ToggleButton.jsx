import { useState } from 'react'

function ToggleButton() {
  const [isOn, setIsOn] = useState(false)

  return (
    <div className="challenge-content">
      <p>Status: {isOn ? 'ON' : 'OFF'}</p>
      <button onClick={() => setIsOn((prevState) => !prevState)}>Toggle</button>
    </div>
  )
}

export default ToggleButton