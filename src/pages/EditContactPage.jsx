import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ContactForm from '../components/ContactForm'

function EditContactPage({ contacts, onUpdate }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const [contact, setContact] = useState(null)

  useEffect(() => {
    const foundContact = contacts.find((entry) => String(entry.id) === id)
    setContact(foundContact || null)
  }, [contacts, id])

  const handleSubmit = async (formData) => {
    await onUpdate(id, formData)
    navigate('/')
  }

  if (!contact) {
    return <p className="empty-state">Contact not found.</p>
  }

  return (
    <section className="page-card">
      <div className="page-header">
        <div>
          <p className="eyebrow">Edit</p>
          <h2>Update contact</h2>
        </div>
      </div>
      <ContactForm initialValues={contact} onSubmit={handleSubmit} submitLabel="Update Contact" />
    </section>
  )
}

export default EditContactPage
