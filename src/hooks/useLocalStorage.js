import { useState } from 'react'

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    const savedValue = localStorage.getItem(key)

    if (savedValue !== null) {
      try {
        return JSON.parse(savedValue)
      } catch {
        return initialValue
      }
    }

    return initialValue
  })

  const setValue = (value) => {
    setStoredValue((prevValue) => {
      const nextValue =
        typeof value === 'function' ? value(prevValue) : value

      localStorage.setItem(key, JSON.stringify(nextValue))
      return nextValue
    })
  }

  return [storedValue, setValue]
}

export default useLocalStorage