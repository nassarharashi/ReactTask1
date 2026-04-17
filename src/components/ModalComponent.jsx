import { useState } from 'react'

function ModalComponent() {
  const [isOpen, setIsOpen] = useState(false)

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      setIsOpen(false)
    }
  }

  return (
    <div className="challenge-content">
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      {isOpen && (
        <div className="modal-overlay" onClick={handleOverlayClick}>
          <div className="modal-box">
            <h3>Simple Modal</h3>
            <p>This modal closes with the close button or overlay click.</p>
            <button onClick={() => setIsOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ModalComponent