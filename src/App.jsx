import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import CustomerDetailPage from './pages/CustomerDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import { createContact, deleteContact, fetchContacts, updateContact } from './services/contactService'

function App() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadContacts = async () => {
    try {
      setLoading(true)
      const data = await fetchContacts()
      setContacts(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadContacts()
  }, [])

  const handleCreate = async (contact) => {
    const created = await createContact(contact)
    setContacts((previous) => [created, ...previous])
  }

  const handleUpdate = async (id, updatedContact) => {
    const updated = await updateContact(id, updatedContact)
    setContacts((previous) => previous.map((contact) => (contact.id === Number(id) ? updated : contact)))
  }

  const handleDelete = async (id) => {
    await deleteContact(id)
    setContacts((previous) => previous.filter((contact) => contact.id !== id))
  }

  return (
    <BrowserRouter>
      <main className="app-shell">
        <nav className="top-nav">
          <Link to="/" className="logo">
            ContactPro
          </Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                contacts={contacts}
                loading={loading}
                error={error}
                onDelete={handleDelete}
                onCreate={handleCreate}
                onUpdate={handleUpdate}
              />
            }
          />
          <Route path="/contacts/:id" element={<CustomerDetailPage contacts={contacts} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
