import useLocalStorage from '../hooks/useLocalStorage'

function ThemeStorageDemo() {
  const [theme, setTheme] = useLocalStorage('theme', 'light')

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="challenge-content">
      <p>Saved theme in localStorage: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}

export default ThemeStorageDemo