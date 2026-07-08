import { useEffect, useState } from 'react'

const emptyContact = {
  name: '',
  email: '',
  phone: '',
  website: '',
}

function ContactForm({ initialValues = emptyContact, onSubmit, submitLabel = 'Save Contact' }) {
  const [formData, setFormData] = useState(initialValues)

  useEffect(() => {
    setFormData(initialValues)
  }, [initialValues])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formData)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" value={formData.name} onChange={handleChange} required />
      </label>

      <label>
        Email
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
      </label>

      <label>
        Phone
        <input name="phone" value={formData.phone} onChange={handleChange} required />
      </label>

      <label>
        Website
        <input name="website" value={formData.website} onChange={handleChange} required />
      </label>

      <button type="submit" className="primary-btn">
        {submitLabel}
      </button>
    </form>
  )
}

export default ContactForm
