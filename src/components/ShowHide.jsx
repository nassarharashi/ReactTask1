import { useState } from 'react'

function ShowHide() {
  const [showParagraph, setShowParagraph] = useState(true)

  return (
    <div className="challenge-content">
      <button onClick={() => setShowParagraph((prevState) => !prevState)}>
        Hide/Show
      </button>
      {showParagraph && (
        <p>This paragraph can be shown or hidden using conditional rendering.</p>
      )}
    </div>
  )
}

export default ShowHide