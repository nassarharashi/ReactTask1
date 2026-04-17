import { useEffect, useState } from 'react'

function FetchPosts() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=10',
        )

        if (!response.ok) {
          throw new Error('Failed to fetch posts.')
        }

        const data = await response.json()
        setPosts(data)
      } catch (fetchError) {
        setError(fetchError.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  return (
    <div className="challenge-content">
      {loading && <p>Loading posts...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FetchPosts