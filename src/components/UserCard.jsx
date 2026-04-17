function UserCard({ name, title }) {
  return (
    <div className="challenge-content">
      <p>
        <strong>Name:</strong> {name}
      </p>
      <p>
        <strong>Title:</strong> {title}
      </p>
    </div>
  )
}

export default UserCard