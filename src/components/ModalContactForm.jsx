import { useEffect, useState } from 'react'

const emptyContact = {
  name: '',
  email: '',
  phone: '',
}

function ModalContactForm({ initialValues = emptyContact, onSubmit, onClose, submitLabel = 'Save Contact' }) {
  const [formData, setFormData] = useState(initialValues)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setFormData(initialValues)
    setErrors({})
  }, [initialValues])

  const validatePhoneNumber = (phone) => {
    return /^\d+$/.test(phone) && phone.length >= 7
  }

  const validateEmail = (email) => {
    return email.trim().endsWith('@gmail.com') && email.includes('@')
  }

  const validateName = (name) => {
    const parts = name.trim().split(/\s+/)
    return parts.length >= 2 && parts.every((part) => part.length > 0)
  }

  const isFormValid = () => {
    return (
      formData.name.trim() &&
      formData.email.trim() &&
      formData.phone.trim() &&
      validateName(formData.name) &&
      validateEmail(formData.email) &&
      validatePhoneNumber(formData.phone)
    )
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    let processedValue = value

    if (name === 'phone') {
      processedValue = value.replace(/[^0-9]/g, '')
    }

    setFormData((previous) => ({ ...previous, [name]: processedValue }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (!validateName(formData.name)) {
      newErrors.name = 'Please enter First Name and Last Name'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Email must end with @gmail.com'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!validatePhoneNumber(formData.phone)) {
      newErrors.phone = 'Phone must contain only numbers (min 7 digits)'
    }
    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const newErrors = validateForm()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onSubmit(formData)
  }

  return (
    <form className="modal-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          placeholder="First Name Last Name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? 'input-error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="text"
          name="email"
          placeholder="example@gmail.com"
          value={formData.email}
          onChange={handleChange}
          className={errors.email ? 'input-error' : ''}
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Contact Number</label>
        <input
          id="phone"
          name="phone"
          placeholder="e.g. 09173456789"
          value={formData.phone}
          onChange={handleChange}
          className={errors.phone ? 'input-error' : ''}
          maxLength="15"
        />
        {errors.phone && <span className="error-message">{errors.phone}</span>}
      </div>

      <div className="modal-actions">
        <button type="button" className="secondary-btn" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="primary-btn" disabled={!isFormValid()}>
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export default ModalContactForm
