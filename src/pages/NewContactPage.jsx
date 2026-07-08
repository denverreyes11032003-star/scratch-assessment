import { useNavigate } from 'react-router-dom'
import ContactForm from '../components/ContactForm'

function NewContactPage({ onCreate }) {
  const navigate = useNavigate()

  const handleSubmit = async (formData) => {
    await onCreate(formData)
    navigate('/')
  }

  return (
    <section className="page-card">
      <div className="page-header">
        <div>
          <p className="eyebrow">Create</p>
          <h2>Add a new contact</h2>
        </div>
      </div>
      <ContactForm onSubmit={handleSubmit} submitLabel="Create Contact" />
    </section>
  )
}

export default NewContactPage
