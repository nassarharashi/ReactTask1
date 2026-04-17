import { useState } from 'react'

function FormValidation() {
  const [formData, setFormData] = useState({ name: '', email: '' })
  const [errors, setErrors] = useState({ name: '', email: '' })

  const validateField = (name, value) => {
    if (name === 'name') {
      return value.trim().length < 3 ? 'Name must be at least 3 characters.' : ''
    }

    if (name === 'email') {
      return value.includes('@') ? '' : 'Email must include @.'
    }

    return ''
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }))
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: validateField(name, value),
    }))
  }

  return (
    <div className="challenge-content">
      <div className="stacked-form">
        <div>
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>
      </div>
    </div>
  )
}

export default FormValidation